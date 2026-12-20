export const composerLimit = 4_000
export const contextLimit = 16_000
export const chatBodyLimit = 64 * 1024
export const contextTurnLimit = 5
export const contextMessageLimit = contextTurnLimit * 2 + 1

export type ChatMessage = { role: 'user' | 'assistant'; content: string }

export const chatErrors = {
  local_only: 'Open Studio at http://127.0.0.1:5173 to send a message.',
  invalid_request: 'Check the length of your message and try again.',
  request_too_large: 'The request is too large. Try a shorter message.',
  not_configured: 'Add OPENAI_API_KEY to .env.local, restart the local server, then try again.',
  provider_configuration: 'Check the OpenAI API key and model in .env.local, then try again.',
  rate_limited: 'OpenAI limited this request. Check your API usage or try again in a moment.',
  timeout: 'The reply took too long. Try again.',
  incomplete_reply: 'The reply was incomplete. Try again or narrow your question.',
  unavailable: 'Studio couldn’t get a reply. Try again.',
} as const

export type ChatErrorCode = keyof typeof chatErrors

export function isChatErrorCode(value: unknown): value is ChatErrorCode {
  return typeof value === 'string' && Object.hasOwn(chatErrors, value)
}

export function contextLength(messages: ChatMessage[]) {
  return messages.reduce((total, message) => total + message.content.length, 0)
}
