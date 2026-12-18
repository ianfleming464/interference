import type { RefObject } from 'react'
import { classicDeck } from './deck'
import type { ClassicCard } from './deck'

type CardsViewProps = {
  card: ClassicCard
  deal: number
  toolRef: RefObject<HTMLElement | null>
}

export default function CardsView({ card, deal, toolRef }: CardsViewProps) {
  const index = classicDeck.findIndex((item) => item.id === card.id) + 1

  return (
    <>
      <section ref={toolRef} tabIndex={0} className="card-tool" aria-label="Classic card" aria-describedby="card-instructions" aria-keyshortcuts="Space P" aria-live="polite" aria-atomic="true">
        <div key={deal} className={`paper-card${deal > 0 ? ' card-dealt' : ''}`}>
          <span className="card-index">Card {String(index).padStart(3, '0')}</span>
          <p className="card-prompt" data-testid="card-prompt">{card.text}</p>
        </div>
      </section>
      <p id="card-instructions" className="sr-only">With this card focused, press Space to draw or P to pin or unpin. Alt Shift C draws from anywhere outside editable fields.</p>
    </>
  )
}
