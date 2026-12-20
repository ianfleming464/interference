import { useEffect, useRef, useState } from 'react'
import { chatErrors, composerLimit, isChatErrorCode } from './chat'
import type { ChatMessage } from './chat'
import { prepareChatRequest } from './chatContext'

type Attempt = {
  message: ChatMessage
  body: string
  contextOmitted: boolean
}

type Turn =
  | { state: 'pending'; attempt: Attempt }
  | { state: 'failed'; attempt: Attempt; error: string }

export function useStudioChat() {
  const [history, setHistory] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState('')
  const [turn, setTurn] = useState<Turn | null>(null)
  const [contextOmitted, setContextOmitted] = useState(false)
  const activeRequest = useRef<AbortController | null>(null)

  useEffect(() => () => {
    const controller = activeRequest.current
    activeRequest.current = null
    controller?.abort()
  }, [])

  async function sendAttempt(attempt: Attempt) {
    if (activeRequest.current) return

    const controller = new AbortController()
    activeRequest.current = controller
    setTurn({ state: 'pending', attempt })
    setContextOmitted(attempt.contextOmitted)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: attempt.body,
        signal: controller.signal,
      })
      const payload: unknown = await response.json()
      if (activeRequest.current !== controller) return

      if (response.ok && payload && typeof payload === 'object'
        && 'reply' in payload && typeof payload.reply === 'string' && payload.reply.trim()) {
        const reply = payload.reply
        setHistory((previous) => [...previous, attempt.message, { role: 'assistant', content: reply }])
        setTurn(null)
      } else {
        const code = payload && typeof payload === 'object' && 'error' in payload ? payload.error : null
        const error = isChatErrorCode(code) ? chatErrors[code] : chatErrors.unavailable
        setTurn({ state: 'failed', attempt, error })
      }
    } catch {
      if (activeRequest.current === controller) {
        setTurn({ state: 'failed', attempt, error: chatErrors.unavailable })
      }
    } finally {
      if (activeRequest.current === controller) activeRequest.current = null
    }
  }

  const canSend = !turn && draft.length <= composerLimit && Boolean(draft.trim())

  function send() {
    if (!canSend || activeRequest.current) return

    const message: ChatMessage = { role: 'user', content: draft }
    const request = prepareChatRequest(history, message)
    setDraft('')
    void sendAttempt({ message, ...request })
  }

  function retry() {
    if (turn?.state === 'failed') void sendAttempt(turn.attempt)
  }

  function editMessage() {
    if (turn?.state !== 'failed') return
    setDraft(turn.attempt.message.content)
    setTurn(null)
  }

  function newConversation() {
    const controller = activeRequest.current
    activeRequest.current = null
    controller?.abort()
    setHistory([])
    setDraft('')
    setTurn(null)
    setContextOmitted(false)
  }

  return {
    transcript: turn ? [...history, turn.attempt.message] : history,
    draft, setDraft, turn, contextOmitted, canSend,
    send, retry, editMessage, newConversation,
  }
}
