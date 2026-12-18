import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { classicDeck } from './deck'
import type { ClassicCard } from './deck'
import { drawCard } from './drawCard'
import { loadFavourites, saveFavourites } from './favouritesStorage'
import { isDrawShortcut } from './shortcut'

export function useClassicCards(drawButton: RefObject<HTMLButtonElement | null>) {
  const [currentCard, setCurrentCard] = useState<ClassicCard | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [favourites, setFavourites] = useState(loadFavourites)
  const opener = useRef<HTMLElement | null>(null)

  function showCard(card: ClassicCard) {
    if (!drawerOpen) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    }
    setCurrentCard(card)
    setDrawerOpen(true)
  }

  function draw() {
    const nextCard = drawCard(classicDeck, currentCard?.id)
    if (nextCard) showCard(nextCard)
  }

  function close() {
    setDrawerOpen(false)
    const target = opener.current
    if (target?.isConnected && target !== document.body) target.focus()
    else drawButton.current?.focus()
  }

  function toggleFavourite(id: string) {
    const ids = favourites.ids.includes(id)
      ? favourites.ids.filter((savedId) => savedId !== id)
      : [...favourites.ids, id]
    const message = saveFavourites(ids)
    setFavourites({ ids, message })
  }

  // Refresh after each render so the handler uses current card and drawer state.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (isDrawShortcut(event)) {
        event.preventDefault()
        draw()
      } else if (event.key === 'Escape' && drawerOpen && !event.defaultPrevented && !event.isComposing) {
        event.preventDefault()
        close()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return {
    currentCard, drawerOpen, favourites,
    favouriteCards: classicDeck.filter((card) => favourites.ids.includes(card.id)),
    draw, showCard, close, toggleFavourite,
  }
}
