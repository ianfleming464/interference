import { useEffect, useRef, useSyncExternalStore } from 'react'

type View = {
  id: string
  label: string
  purpose: string
  heading: string
  description: string
  availability: string
}

const studioView: View = {
  id: 'studio',
  label: 'Studio',
  purpose: 'Your session workspace',
  heading: 'Room for the next idea.',
  description: 'A place for practical experiments in sound, composition and finishing. Keep your music open in Logic Pro and use this space when you need direction.',
  availability: 'Session controls and experiment generation are not available yet.',
}

const views: View[] = [
  studioView,
  {
    id: 'cards',
    label: 'Cards',
    purpose: 'A change of perspective',
    heading: 'An invitation to try something else.',
    description: 'Creative constraints will offer a different way into the music. Draw one when you need a small interruption, then return to what you are making.',
    availability: 'The card deck and drawer are not available yet.',
  },
  {
    id: 'library',
    label: 'Library',
    purpose: 'Ideas worth returning to',
    heading: 'Leave a little for later.',
    description: 'Your saved experiments and session notes will live here, ready to revisit when an earlier idea has something more to give.',
    availability: 'Saving, notes and library search are not available yet.',
  },
  {
    id: 'studio-setup',
    label: 'Studio Setup',
    purpose: 'The instruments at hand',
    heading: 'Start with what you have.',
    description: 'A simple inventory will keep experiments grounded in your own instruments, effects and hardware, with Logic Pro at the centre.',
    availability: 'Inventory editing and equipment preferences are not available yet.',
  },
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

  useEffect(() => {
    document.title = `${view.label} · Interference`
  }, [view.label])

  return (
    <div className="app-shell mx-auto flex min-h-dvh w-full max-w-6xl flex-col">
      <a
        className="skip-link"
        href="#workspace"
        onClick={(event) => {
          // Keep the skip link out of view navigation and browser history.
          event.preventDefault()
          workspace.current?.focus()
        }}
      >
        Skip to workspace
      </a>

      <header className="app-header">
        <div className="brand">Interference<span className="brand-caption">A companion to your music</span></div>
        <nav aria-label="Main navigation">
          <ul className="navigation flex flex-wrap gap-1">
            {views.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={view.id === item.id ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="workspace" ref={workspace} tabIndex={-1} className="workspace flex-1" aria-labelledby="view-title">
        <div className="workspace-heading">
          <h1 id="view-title" className="workspace-label">{view.label}</h1>
          <p className="workspace-purpose">{view.purpose}</p>
        </div>
        <section className="empty-state" aria-labelledby="empty-title">
          <h2 id="empty-title">{view.heading}</h2>
          <p className="description">{view.description}</p>
          <p className="availability">{view.availability}</p>
        </section>
      </main>

      <footer className="app-footer">Structure when you need direction. Silence when you’re making music.</footer>
    </div>
  )
}
