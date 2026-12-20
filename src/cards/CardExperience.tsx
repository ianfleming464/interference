'use client'

import { createContext, useContext } from 'react'
import type { RefObject } from 'react'
import CardControls from './CardControls'
import CardDrawer from './CardDrawer'
import CardsView from './CardsView'
import type { useClassicCards } from './useClassicCards'

type ClassicCardsContextValue = {
  cards: ReturnType<typeof useClassicCards>
  cardTool: RefObject<HTMLElement | null>
  pinnedButton: RefObject<HTMLButtonElement | null>
}

export const ClassicCardsContext = createContext<ClassicCardsContextValue | null>(null)

export default function CardExperience() {
  const context = useContext(ClassicCardsContext)
  if (!context) throw new Error('CardExperience requires the workspace card state.')
  const { cards, cardTool, pinnedButton } = context

  return (
    <div className="card-experience">
      <CardsView card={cards.currentCard} deal={cards.deal} toolRef={cardTool} />
      <CardControls
        pinned={cards.isPinned}
        pinsOpen={cards.pinsOpen}
        pinnedButton={pinnedButton}
        onDraw={cards.draw}
        onPin={() => cards.toggleFavourite(cards.currentCard.id)}
        onTogglePins={cards.togglePins}
      />
      {cards.favourites.message && <p className="storage-message" role="status">{cards.favourites.message}</p>}
      {cards.pinsOpen && (
        <CardDrawer
          favourites={cards.favouriteCards}
          onOpen={(card) => {
            cards.showCard(card)
            cardTool.current?.focus()
          }}
          onRemove={cards.toggleFavourite}
          onClose={cards.closePins}
        />
      )}
    </div>
  )
}
