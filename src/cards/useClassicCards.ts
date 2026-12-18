import { useEffect, useState } from 'react'
import type { RefObject } from 'react'
import { classicDeck } from './deck'
import type { ClassicCard } from './deck'
import { drawCard } from './drawCard'
import { loadFavourites, saveFavourites } from './favouritesStorage'
import { getCardToolShortcut, isDrawShortcut } from './shortcut'

function initialCard(): ClassicCard {
  const card = classicDeck[0]
  if (!card) throw new Error('The Classic deck must contain at least one card.')
  return card
}

export function useClassicCards(
  cardTool: RefObject<HTMLElement | null>,
  pinnedButton: RefObject<HTMLButtonElement | null>,
  drawerTrigger: RefObject<HTMLButtonElement | null>,
  inCards: boolean,
) {
  const [currentCard, setCurrentCard] = useState(initialCard)
  const [deal, setDeal] = useState(0)
  const [cardDrawerOpen, setCardDrawerOpen] = useState(false)
  const [pinsOpen, setPinsOpen] = useState(false)
  const [favourites, setFavourites] = useState(loadFavourites)

  function showCard(card: ClassicCard) {
    setCurrentCard(card)
    setPinsOpen(false)
  }

  function draw() {
    const nextCard = drawCard(classicDeck, currentCard.id)
    if (nextCard) {
      setCurrentCard(nextCard)
      setDeal((previous) => previous + 1)
      if (!inCards) setCardDrawerOpen(true)
    }
  }

  function closeCardDrawer() {
    setCardDrawerOpen(false)
    setPinsOpen(false)
    drawerTrigger.current?.focus()
  }

  function closePins() {
    setPinsOpen(false)
    pinnedButton.current?.focus()
  }

  function togglePins() {
    if (pinsOpen) closePins()
    else setPinsOpen(true)
  }

  function toggleFavourite(id: string) {
    const ids = favourites.ids.includes(id)
      ? favourites.ids.filter((savedId) => savedId !== id)
      : [...favourites.ids, id]
    const message = saveFavourites(ids)
    setFavourites({ ids, message })
  }

  // Refresh after render so shortcuts use current card, pin and drawer state.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const action = getCardToolShortcut(event, cardTool.current)
      if (isDrawShortcut(event) || action === 'draw') {
        event.preventDefault()
        draw()
      } else if (action === 'pin') {
        event.preventDefault()
        toggleFavourite(currentCard.id)
      } else if (event.key === 'Escape' && !event.defaultPrevented && !event.isComposing) {
        if (pinsOpen) {
          event.preventDefault()
          closePins()
        } else if (cardDrawerOpen) {
          event.preventDefault()
          closeCardDrawer()
        }
      }
    }
    function onNavigate() {
      setCardDrawerOpen(false)
      setPinsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('hashchange', onNavigate)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('hashchange', onNavigate)
    }
  })

  return {
    currentCard, deal, cardDrawerOpen, pinsOpen, favourites,
    isPinned: favourites.ids.includes(currentCard.id),
    favouriteCards: classicDeck.filter((card) => favourites.ids.includes(card.id)),
    draw, showCard, closeCardDrawer, closePins, togglePins, toggleFavourite,
  }
}
