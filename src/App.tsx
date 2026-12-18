import { useEffect, useRef, useSyncExternalStore } from 'react'
import CardControls from './cards/CardControls'
import CardDialog from './cards/CardDialog'
import CardDrawer from './cards/CardDrawer'
import CardsView from './cards/CardsView'
import { useClassicCards } from './cards/useClassicCards'

type View = {
  id: string
  label: string
  purpose: string
  emptyTitle: string
  availability: string
}

const studioView: View = {
  id: 'studio', label: 'Studio', purpose: 'Studio Companion',
  emptyTitle: 'No active experiment',
  availability: 'Session configuration and experiment generation are not available yet.',
}
const views: View[] = [
  studioView,
  { id: 'cards', label: 'Cards', purpose: 'Creative constraints', emptyTitle: '', availability: '' },
  { id: 'library', label: 'Library', purpose: 'Your saved work', emptyTitle: 'No saved experiments', availability: 'Saving experiments and session notes is not available yet. Pinned cards are kept with the card deck.' },
  { id: 'studio-setup', label: 'Studio Setup', purpose: 'Instruments and equipment', emptyTitle: 'Inventory is not available yet', availability: 'Equipment editing and recommendation restrictions will be configured here.' },
]

function getCurrentView() {
  const hash = window.location.hash.slice(1)
  return views.find((view) => view.id === hash) ?? studioView
}
function subscribeToNavigation(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export default function App() {
  const view = useSyncExternalStore(subscribeToNavigation, getCurrentView)
  const workspace = useRef<HTMLElement>(null)
  const cardTool = useRef<HTMLElement>(null)
  const pinnedButton = useRef<HTMLButtonElement>(null)
  const drawerTrigger = useRef<HTMLButtonElement>(null)
  const inCards = view.id === 'cards'
  const cards = useClassicCards(cardTool, pinnedButton, drawerTrigger, inCards)

  useEffect(() => {
    document.title = `${view.label} · Interference`
  }, [view.label])

  const cardExperience = (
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

  return (
    <div className="application min-h-dvh">
      <a className="skip-link" href="#workspace" onClick={(event) => {
        event.preventDefault()
        workspace.current?.focus()
      }}>Skip to workspace</a>
      <div className="workspace-utilities">
        <label className="workspace-switch">
          <span>Workspace</span>
          <select value={view.id} onChange={(event) => { window.location.hash = event.currentTarget.value }}>
            {views.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        {!inCards && <button ref={drawerTrigger} type="button" className="hardware-button primary-trigger" aria-keyshortcuts="Alt+Shift+C" aria-haspopup="dialog" onClick={cards.draw}>Draw a card</button>}
      </div>

      <main id="workspace" ref={workspace} tabIndex={-1} aria-labelledby="view-title" className="workspace">
        <div className="workspace-heading">
          <p className="workspace-purpose">{view.purpose}</p>
          <h1 id="view-title">{view.label}</h1>
        </div>
        {inCards ? cardExperience : (
          <section className="studio-surface" aria-labelledby="empty-title">
            <h2 id="empty-title">{view.emptyTitle}</h2>
            <p>{view.availability}</p>
            <a href="#cards">Open creative constraint cards</a>
          </section>
        )}
      </main>
      {cards.cardDrawerOpen && !inCards && (
        <CardDialog cardTool={cardTool} fallbackFocus={workspace} onClose={cards.closeCardDrawer} onCancel={cards.pinsOpen ? cards.closePins : cards.closeCardDrawer}>{cardExperience}</CardDialog>
      )}
    </div>
  )
}
