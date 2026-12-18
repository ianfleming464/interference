import { useEffect, useRef } from 'react'
import type { ClassicCard } from './deck'

type CardDrawerProps = {
  card: ClassicCard
  favourite: boolean
  message: string | null
  onDraw: () => void
  onToggleFavourite: () => void
  onClose: () => void
}

export default function CardDrawer({ card, favourite, message, onDraw, onToggleFavourite, onClose }: CardDrawerProps) {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.focus()
  }, [])

  return (
    <aside id="card-drawer" className="card-drawer" aria-labelledby="drawer-title">
      <div className="drawer-heading">
        <h2 id="drawer-title" ref={heading} tabIndex={-1}>Classic card</h2>
        <button type="button" className="quiet-button" onClick={onClose}>Close card</button>
      </div>
      <p className="constraint-card" data-testid="card-prompt" aria-live="polite" aria-atomic="true">{card.text}</p>
      <div className="card-actions">
        <button type="button" className="action-button" onClick={onDraw}>Draw another</button>
        <button type="button" className="quiet-button" aria-pressed={favourite} onClick={onToggleFavourite}>
          {favourite ? 'Unfavourite' : 'Favourite'}
        </button>
      </div>
      <p className="card-hint">Take what is useful. Leave the rest.</p>
      {message && <p className="storage-message" role="status">{message}</p>}
    </aside>
  )
}
