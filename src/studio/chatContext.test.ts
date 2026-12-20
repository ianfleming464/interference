import { describe, expect, it } from 'vitest'
import type { ChatMessage } from './chat'
import { prepareChatRequest } from './chatContext'

const user = (content: string): ChatMessage => ({ role: 'user', content })
const assistant = (content: string): ChatMessage => ({ role: 'assistant', content })

describe('chat context', () => {
  it('keeps the newest five whole turns in order and leaves the transcript intact', () => {
    const history = Array.from({ length: 7 }, (_, index) => [
      user(`Message ${index}`), assistant(`Reply ${index}`),
    ]).flat()
    const latest = user('  A follow-up\nwith two lines.  ')
    const request = prepareChatRequest(history, latest)

    expect(request.contextOmitted).toBe(true)
    expect(JSON.parse(request.body)).toEqual({ messages: [...history.slice(4), latest] })
    expect(history).toHaveLength(14)
  })

  it('stops at the first whole turn that does not fit the character budget', () => {
    const currentTurn = [user('A new direction'), assistant('Try resampling it')]
    const history = [user('First idea'), assistant('First reply'), user('Next idea'), assistant('a'.repeat(16_000)), ...currentTurn]
    const latest = user('How?')
    const request = prepareChatRequest(history, latest)

    expect(request.contextOmitted).toBe(true)
    expect(JSON.parse(request.body)).toEqual({ messages: [...currentTurn, latest] })
  })

  it('applies the byte budget to the actual JSON, including escaped characters', () => {
    const history = [user('A previous question'), assistant('\u0000'.repeat(12_000))]
    const latest = user('\u0000'.repeat(3_900) + 'Keep this')
    const request = prepareChatRequest(history, latest)

    expect(request.contextOmitted).toBe(true)
    expect(JSON.parse(request.body)).toEqual({ messages: [latest] })
  })

  it('keeps all eligible short history without reporting an omission', () => {
    const messages = [user('Make the loop stranger'), assistant('Leave the bass untouched and resample the hats'), user('What about the snare?')]
    const request = prepareChatRequest(messages.slice(0, -1), messages[2])
    expect(request.contextOmitted).toBe(false)
    expect(JSON.parse(request.body)).toEqual({ messages })
  })
})
