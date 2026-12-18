import { useRef } from 'react'
import type { ClassicCard } from './deck'

type CardsViewProps = {
  currentCard: ClassicCard | null
  favourites: ClassicCard[]
  message: string | null
  onOpen: (card: ClassicCard) => void
  onDraw: () => void
  onRemove: (id: string) => void
}

export default function CardsView({ currentCard, favourites, message, onOpen, onDraw, onRemove }: CardsViewProps) {
  const favouritesHeading = useRef<HTMLHeadingElement>(null)
  return (
    <div className="cards-view">
      <p className="description">One small interruption, then back to the music. Draw from 60 original creative constraints, available without an AI connection.</p>
      <div className="card-actions">
        <button type="button" className="action-button" onClick={onDraw}>Draw a classic card</button>
        {currentCard && <button type="button" className="quiet-button" onClick={() => onOpen(currentCard)}>Open current card</button>}
      </div>
      <p className="card-hint">Draw from any view with Alt + Shift + C, outside text fields.</p>
      <section className="favourites" aria-labelledby="favourites-title">
        <h2 id="favourites-title" ref={favouritesHeading} tabIndex={-1}>Favourite cards</h2>
        {message && <p className="storage-message" role="status">{message}</p>}
        {favourites.length === 0 ? (
          <p className="description">No favourites yet. Keep a card here when you want to return to it.</p>
        ) : (
          <ul className="favourites-list">
            {favourites.map((card) => (
              <li key={card.id}>
                <p>{card.text}</p>
                <div className="card-actions">
                  <button type="button" className="quiet-button" onClick={() => onOpen(card)} aria-label={`Open card: ${card.text}`}>Open card</button>
                  <button type="button" className="quiet-button" onClick={() => {
                    onRemove(card.id)
                    favouritesHeading.current?.focus()
                  }} aria-label={`Remove favourite: ${card.text}`}>Remove favourite</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
