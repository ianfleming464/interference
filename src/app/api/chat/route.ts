import OpenAI, { APIConnectionTimeoutError, APIError } from 'openai'
import { z } from 'zod'
import {
  chatBodyLimit, chatErrors, composerLimit, contextLength, contextLimit, contextMessageLimit,
} from '../../../studio/chat'
import type { ChatErrorCode } from '../../../studio/chat'
import { studioInstructions } from './instructions'

const localHost = '127.0.0.1:5173'
const localOrigin = `http://${localHost}`
const defaultModel = 'gpt-6.2-sol'
const responseHeaders = { 'Cache-Control': 'no-store' }

const messageSchema = z.strictObject({
  role: z.enum(['user', 'assistant']),
  content: z.string().min(1).max(contextLimit).refine((value) => value.trim().length > 0),
})

const requestSchema = z.strictObject({
  messages: z.array(messageSchema).min(1).max(contextMessageLimit),
}).refine(({ messages }) => {
  return messages.length % 2 === 1
    && contextLength(messages) <= contextLimit
    && messages.every(({ role, content }, index) => index % 2 === 0
      ? role === 'user' && content.length <= composerLimit
      : role === 'assistant')
})

function chatError(code: ChatErrorCode, status: number) {
  return Response.json({ error: code, message: chatErrors[code] }, { status, headers: responseHeaders })
}

async function readJson(body: NonNullable<Request['body']>) {
  const reader = body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let text = ''
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > chatBodyLimit) {
        await reader.cancel()
        return { oversized: true } as const
      }
      text += decoder.decode(value, { stream: true })
    }
    const value: unknown = JSON.parse(text + decoder.decode())
    return { oversized: false, value } as const
  } finally {
    reader.releaseLock()
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (request.headers.get('host') !== localHost || (origin !== null && origin !== localOrigin)) {
    return chatError('local_only', 403)
  }
  const mediaType = request.headers.get('content-type')?.split(';', 1)[0]?.trim().toLowerCase()
  if (mediaType !== 'application/json') return chatError('invalid_request', 415)
  if (Number(request.headers.get('content-length')) > chatBodyLimit) {
    return chatError('request_too_large', 413)
  }
  if (!request.body) return chatError('invalid_request', 400)

  let input: Awaited<ReturnType<typeof readJson>>
  try {
    input = await readJson(request.body)
  } catch {
    return chatError('invalid_request', 400)
  }
  if (input.oversized) return chatError('request_too_large', 413)

  const parsed = requestSchema.safeParse(input.value)
  if (!parsed.success) return chatError('invalid_request', 400)

  const apiKey = process.env.OPENAI_API_KEY?.trim()
  if (!apiKey) return chatError('not_configured', 503)

  try {
    const client = new OpenAI({
      apiKey,
      baseURL: 'https://api.openai.com/v1',
      logLevel: 'off',
      timeout: 45_000,
      maxRetries: 0,
    })
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL?.trim() || defaultModel,
      instructions: studioInstructions,
      input: parsed.data.messages,
      store: false,
      max_output_tokens: 2_048,
    }, { signal: request.signal })

    if (response.status === 'incomplete') return chatError('incomplete_reply', 502)
    if (response.status !== 'completed') return chatError('unavailable', 502)

    const refusal = response.output.flatMap((item) => item.type === 'message'
      ? item.content.filter((part) => part.type === 'refusal').map((part) => part.refusal)
      : []).join('\n').trim()
    const reply = refusal || response.output_text.trim()
    if (!reply) return chatError('unavailable', 502)

    return Response.json({ reply }, { headers: responseHeaders })
  } catch (error) {
    if (error instanceof APIConnectionTimeoutError) return chatError('timeout', 504)
    if (error instanceof APIError) {
      if (error.status === 429) return chatError('rate_limited', 429)
      if (error.status === 401 || error.status === 403 || error.status === 404) {
        return chatError('provider_configuration', 503)
      }
    }
    return chatError('unavailable', 502)
  }
}
