import { chatBodyLimit, contextLength, contextLimit, contextMessageLimit } from './chat'
import type { ChatMessage } from './chat'

export function prepareChatRequest(transcript: ChatMessage[], latest: ChatMessage) {
  const encoder = new TextEncoder()
  let body = JSON.stringify({ messages: [latest] })
  let first = transcript.length
  const earliest = Math.max(0, transcript.length - (contextMessageLimit - 1))

  for (let index = transcript.length - 2; index >= earliest; index -= 2) {
    const messages = [...transcript.slice(index), latest]
    if (contextLength(messages) > contextLimit) break

    const candidate = JSON.stringify({ messages })
    if (encoder.encode(candidate).byteLength > chatBodyLimit) break

    body = candidate
    first = index
  }

  return { body, contextOmitted: first > 0 }
}
