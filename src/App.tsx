'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useRef } from 'react'
import type { ReactNode } from 'react'
import { workspaces } from './app/workspaces'
import CardDialog from './cards/CardDialog'
import CardExperience, { ClassicCardsContext } from './cards/CardExperience'
import { useClassicCards } from './cards/useClassicCards'
import StudioConversation from './studio/StudioConversation'
import { useStudioChat } from './studio/useStudioChat'

const workspaceOptions = Object.entries(workspaces)

export default function App({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  if (!workspaceOptions.some(([path]) => path === pathname)) return children

  return <Workspace pathname={pathname}>{children}</Workspace>
}

function Workspace({ pathname, children }: { pathname: string; children: ReactNode }) {
  const router = useRouter()
  const workspace = useRef<HTMLElement>(null)
  const cardTool = useRef<HTMLElement>(null)
  const pinnedButton = useRef<HTMLButtonElement>(null)
  const drawerTrigger = useRef<HTMLButtonElement>(null)
  const inCards = pathname === '/cards'
  const cards = useClassicCards(pathname, cardTool, pinnedButton, drawerTrigger)
  const chat = useStudioChat()

  return (
    <ClassicCardsContext.Provider value={{ cards, cardTool, pinnedButton }}>
      <div className="application min-h-dvh">
        <a className="skip-link" href="#workspace" onClick={(event) => {
          event.preventDefault()
          workspace.current?.focus()
        }}>Skip to workspace</a>
        <div className="workspace-utilities">
          <label className="workspace-switch">
            <span>Workspace</span>
            <select value={pathname} onChange={(event) => router.push(event.currentTarget.value)}>
              {workspaceOptions.map(([path, view]) => <option key={path} value={path}>{view.label}</option>)}
            </select>
          </label>
          {!inCards && <button ref={drawerTrigger} type="button" className="hardware-button primary-trigger" aria-keyshortcuts="Alt+Shift+C" aria-haspopup="dialog" onClick={cards.draw}>Draw a card</button>}
        </div>

        <main id="workspace" ref={workspace} tabIndex={-1} aria-labelledby="view-title" className="workspace">
          {children}
          {!inCards && <StudioConversation chat={chat} />}
        </main>
        {cards.cardDrawerOpen && !inCards && (
          <CardDialog cardTool={cardTool} fallbackFocus={workspace} onClose={cards.closeCardDrawer} onCancel={cards.pinsOpen ? cards.closePins : cards.closeCardDrawer}>
            <CardExperience />
          </CardDialog>
        )}
      </div>
    </ClassicCardsContext.Provider>
  )
}
