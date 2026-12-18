import { useEffect, useRef } from 'react'
import type { ClassicCard } from './deck'

type CardDrawerProps = {
  favourites: ClassicCard[]
  onOpen: (card: ClassicCard) => void
  onRemove: (id: string) => void
  onClose: () => void
}

export default function CardDrawer({ favourites, onOpen, onRemove, onClose }: CardDrawerProps) {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.focus()
  }, [])

  return (
    <section id="pinned-cards" className="pinned-drawer" aria-labelledby="pinned-title">
      <div className="drawer-heading">
        <h2 id="pinned-title" ref={heading} tabIndex={-1}>Pinned cards</h2>
        <button type="button" className="hardware-button" onClick={onClose}>Close pinned cards</button>
      </div>
      {favourites.length === 0 ? <p className="drawer-empty">No pinned cards yet.</p> : (
        <ul className="pinned-list">
          {favourites.map((card) => (
            <li key={card.id}>
              <button type="button" className="pinned-prompt" onClick={() => onOpen(card)} aria-label={`Open card: ${card.text}`}>{card.text}</button>
              <button type="button" className="hardware-button" onClick={() => {
                onRemove(card.id)
                heading.current?.focus()
              }} aria-label={`Unpin card: ${card.text}`}>Unpin</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
