import { useRef } from 'react'
import { composerLimit } from './chat'
import type { useStudioChat } from './useStudioChat'

export default function StudioConversation({ chat }: { chat: ReturnType<typeof useStudioChat> }) {
  const composer = useRef<HTMLTextAreaElement>(null)
  const pending = chat.turn?.state === 'pending'
  const failed = chat.turn?.state === 'failed' ? chat.turn : null

  return (
    <section className="studio-surface" aria-labelledby="conversation-title">
      <div className="studio-toolbar">
        <h2 id="conversation-title">Conversation</h2>
        <button type="button" className="studio-button" disabled={!chat.transcript.length && !chat.draft}
          onClick={() => {
            if (!window.confirm('Start a new conversation? This will clear your messages and any unsent draft.')) return
            chat.newConversation()
            composer.current?.focus()
          }}>New conversation</button>
      </div>

      <div role="log" aria-label="Conversation transcript">
        {chat.transcript.length > 0 && (
          <ol className="studio-transcript" role="list">
            {chat.transcript.map((message, index) => (
              <li key={index} className={`studio-message studio-message--${message.role}`}>
                <p className="studio-speaker">{message.role === 'user' ? 'You' : 'Interference'}</p>
                <p className="studio-message-text">{message.content}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
      {chat.contextOmitted && (
        <p className="studio-notice" role="status">Earlier messages were left out of the request. You can still read them above.</p>
      )}
      <p className="studio-notice" role="status">{pending ? 'Waiting for a reply…' : ''}</p>
      {failed && (
        <div className="studio-recovery">
          <p role="alert">{failed.error}</p>
          <div className="studio-actions">
            <button type="button" className="studio-button" onClick={() => {
              chat.retry()
              composer.current?.focus()
            }}>Retry</button>
            <button type="button" className="studio-button" onClick={() => {
              chat.editMessage()
              composer.current?.focus()
            }}>Edit message</button>
          </div>
        </div>
      )}

      <form className="studio-composer" onSubmit={(event) => {
        event.preventDefault()
        if (!chat.canSend) return
        chat.send()
        composer.current?.focus()
      }}>
        <label htmlFor="studio-message">Message</label>
        <textarea id="studio-message" ref={composer} rows={3} maxLength={composerLimit}
          placeholder="Describe what you’re making or where you’re stuck."
          value={chat.draft} readOnly={pending || Boolean(failed)} aria-describedby="studio-shortcut"
          onChange={(event) => chat.setDraft(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && !event.nativeEvent.isComposing) {
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }
          }}
        />
        <div className="studio-actions studio-compose-actions">
          <p id="studio-shortcut">Cmd/Ctrl + Enter to send</p>
          <button type="submit" className="studio-button studio-send" disabled={!chat.canSend}>Send</button>
        </div>
      </form>
    </section>
  )
}
