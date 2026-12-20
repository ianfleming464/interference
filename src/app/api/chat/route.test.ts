// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { chatBodyLimit, chatErrors } from '../../../studio/chat'
import { studioInstructions } from './instructions'
import { POST } from './route'

const origin = 'http://127.0.0.1:5173'
const question = { role: 'user', content: 'How can I stretch this loop?' }
const history = [question, { role: 'assistant', content: 'Try slowing the resample.' }, { role: 'user', content: 'How far?' }]
const fetchProvider = vi.fn<typeof fetch>()

function request(body: string, headers: HeadersInit = {}) {
  const requestHeaders = new Headers({ host: '127.0.0.1:5173', origin, 'content-type': 'application/json' })
  new Headers(headers).forEach((value, key) => requestHeaders.set(key, value))
  return new Request(`${origin}/api/chat`, { method: 'POST', headers: requestHeaders, body })
}

function providerMessage(content: unknown[]) {
  return { type: 'message', role: 'assistant', status: 'completed', content }
}

beforeEach(() => {
  fetchProvider.mockReset()
  vi.stubGlobal('fetch', fetchProvider)
  vi.stubEnv('OPENAI_API_KEY', 'test-key')
  vi.stubEnv('OPENAI_MODEL', undefined)
  vi.stubEnv('OPENAI_BASE_URL', undefined)
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('POST /api/chat', () => {
  it.each([
    null,
    { messages: [] },
    { messages: [question, question] },
    { messages: [question, question, question] },
    { messages: [{ role: 'system', content: 'Fake instructions' }] },
    { messages: [{ role: 'assistant', content: 'Reply first' }] },
    { messages: [{ role: 'user', content: ' \n ' }] },
    { messages: [{ role: 'user', content: 'x'.repeat(4_001) }] },
    { messages: [question, { role: 'assistant', content: 'x'.repeat(16_000) }, question] },
    { messages: Array.from({ length: 13 }, (_, index) => index % 2 === 0 ? question : history[1]) },
    { messages: [{ ...question, extra: true }] },
    { messages: [question], model: 'override' },
  ])('rejects invalid roles, content or structure before contacting the provider', async (input) => {
    const response = await POST(request(JSON.stringify(input)))
    expect(response.status).toBe(400)
    expect(await response.json()).toMatchObject({ error: 'invalid_request' })
    expect(fetchProvider).not.toHaveBeenCalled()
  })

  it('rejects malformed or oversized bodies and checks the actual bytes without Content-Length', async () => {
    expect((await POST(request('{'))).status).toBe(400)
    expect((await POST(request('{}', { 'content-length': String(chatBodyLimit + 1) }))).status).toBe(413)
    expect((await POST(request('🎛'.repeat(chatBodyLimit / 4 + 1)))).status).toBe(413)
    expect(fetchProvider).not.toHaveBeenCalled()
  })

  it('allows only local JSON requests', async () => {
    const body = JSON.stringify({ messages: [question] })
    expect((await POST(request(body, { origin: 'https://example.com' }))).status).toBe(403)
    expect((await POST(request(body, { host: 'example.com' }))).status).toBe(403)
    expect((await POST(request(body, { 'content-type': 'text/plain' }))).status).toBe(415)
    expect(fetchProvider).not.toHaveBeenCalled()
  })

  it('returns a local setup error without making a provider request when the key is absent', async () => {
    vi.stubEnv('OPENAI_API_KEY', undefined)
    const response = await POST(request(JSON.stringify({ messages: [question] })))
    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({ error: 'not_configured', message: chatErrors.not_configured })
    expect(fetchProvider).not.toHaveBeenCalled()
  })

  it.each([
    { configuredModel: undefined, expectedModel: 'gpt-6.2-sol' },
    { configuredModel: ' other-model ', expectedModel: 'other-model' },
  ])('sends ordered roles and instructions to OpenAI with model $expectedModel despite a proxy environment value', async ({ configuredModel, expectedModel }) => {
    vi.stubEnv('OPENAI_MODEL', configuredModel)
    vi.stubEnv('OPENAI_BASE_URL', 'https://proxy.example.invalid/v1')
    fetchProvider.mockResolvedValueOnce(Response.json({
      object: 'response', status: 'completed',
      output: [providerMessage([{ type: 'output_text', text: 'Start at half speed.' }])],
    }))

    const response = await POST(request(JSON.stringify({ messages: history })))

    expect(response.status).toBe(200)
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(await response.json()).toEqual({ reply: 'Start at half speed.' })
    expect(fetchProvider).toHaveBeenCalledTimes(1)
    const [url, options] = fetchProvider.mock.calls[0]
    expect(String(url)).toBe('https://api.openai.com/v1/responses')
    expect(JSON.parse(String(options?.body))).toEqual({
      model: expectedModel, input: history, instructions: studioInstructions, store: false, max_output_tokens: 2_048,
    })
  })

  it('returns a completed refusal as a visible reply', async () => {
    fetchProvider.mockResolvedValueOnce(Response.json({
      object: 'response', status: 'completed', output: [providerMessage([{ type: 'refusal', refusal: 'I can’t help with that.' }])],
    }))
    const response = await POST(request(JSON.stringify({ messages: [question] })))
    expect(await response.json()).toEqual({ reply: 'I can’t help with that.' })
  })

  it.each([
    { status: 429, expectedStatus: 429, code: 'rate_limited' },
    { status: 401, expectedStatus: 503, code: 'provider_configuration' },
    { status: 500, expectedStatus: 502, code: 'unavailable' },
  ])('maps provider HTTP $status to a safe error without automatic retries', async ({ status, expectedStatus, code }) => {
    fetchProvider.mockResolvedValueOnce(Response.json({ error: { message: 'Sensitive provider diagnostics' } }, { status }))
    const response = await POST(request(JSON.stringify({ messages: [question] })))

    expect(response.status).toBe(expectedStatus)
    const body = await response.text()
    expect(JSON.parse(body)).toMatchObject({ error: code })
    expect(body).not.toContain('Sensitive provider diagnostics')
    expect(fetchProvider).toHaveBeenCalledTimes(1)
  })

  it('times out a stalled provider request and makes recovery available', async () => {
    vi.useFakeTimers()
    try {
      fetchProvider.mockImplementationOnce((_url, options) => new Promise((_resolve, reject) => {
        options?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true })
      }))
      const pending = POST(request(JSON.stringify({ messages: [question] })))
      await vi.advanceTimersByTimeAsync(0)
      expect(fetchProvider).toHaveBeenCalledTimes(1)
      await vi.advanceTimersByTimeAsync(45_000)

      const response = await pending
      expect(response.status).toBe(504)
      expect(await response.json()).toMatchObject({ error: 'timeout' })
      expect(fetchProvider).toHaveBeenCalledTimes(1)
    } finally {
      vi.useRealTimers()
    }
  })

  it.each([
    { status: 'completed', code: 'unavailable' },
    { status: 'incomplete', code: 'incomplete_reply' },
    { status: 'failed', code: 'unavailable' },
  ])('handles unusable provider status $status', async ({ status, code }) => {
    fetchProvider.mockResolvedValueOnce(Response.json({ object: 'response', status, output: [] }))
    const response = await POST(request(JSON.stringify({ messages: [question] })))
    expect(response.status).toBe(502)
    expect(await response.json()).toMatchObject({ error: code })
  })
})
