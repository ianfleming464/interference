import { useEffect, useState } from 'react'
import type { RefObject } from 'react'
import { classicDeck } from './deck'
import type { ClassicCard } from './deck'
import { drawCard } from './drawCard'
import { loadFavourites, saveFavourites } from './favouritesStorage'
import type { FavouriteState } from './favouritesStorage'
import { getCardToolShortcut, isDrawShortcut } from './shortcut'

function initialCard(): ClassicCard {
  const card = classicDeck[0]
  if (!card) throw new Error('The Classic deck must contain at least one card.')
  return card
}

const emptyFavourites: FavouriteState = { ids: [], message: null }

export function useClassicCards(
  pathname: string,
  cardTool: RefObject<HTMLElement | null>,
  pinnedButton: RefObject<HTMLButtonElement | null>,
  drawerTrigger: RefObject<HTMLButtonElement | null>,
) {
  const [currentCard, setCurrentCard] = useState(initialCard)
  const [deal, setDeal] = useState(0)
  const [cardDrawerOpen, setCardDrawerOpen] = useState(false)
  const [pinsOpen, setPinsOpen] = useState(false)
  const [previousPathname, setPreviousPathname] = useState(pathname)
  const [savedFavourites, setFavourites] = useState<FavouriteState | null>(null)
  const favourites = savedFavourites ?? emptyFavourites

  // Reset overlays before rendering the new route, including Back and Forward.
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname)
    setCardDrawerOpen(false)
    setPinsOpen(false)
  }

  useEffect(() => {
    const stored = loadFavourites()
    // Server rendering and hydration start with the same empty state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFavourites((current) => current ?? stored)
  }, [])

  function showCard(card: ClassicCard) {
    setCurrentCard(card)
    setPinsOpen(false)
  }

  function draw() {
    const nextCard = drawCard(classicDeck, currentCard.id)
    if (nextCard) {
      setCurrentCard(nextCard)
      setDeal((previous) => previous + 1)
      if (pathname !== '/cards') setCardDrawerOpen(true)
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
    const currentIds = (savedFavourites ?? loadFavourites()).ids
    const ids = currentIds.includes(id)
      ? currentIds.filter((savedId) => savedId !== id)
      : [...currentIds, id]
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
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  })

  return {
    currentCard, deal, cardDrawerOpen, pinsOpen, favourites,
    isPinned: favourites.ids.includes(currentCard.id),
    favouriteCards: classicDeck.filter((card) => favourites.ids.includes(card.id)),
    draw, showCard, closeCardDrawer, closePins, togglePins, toggleFavourite,
  }
}
