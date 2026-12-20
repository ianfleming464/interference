import { render } from '@testing-library/react'
import { usePathname, useRouter } from 'next/navigation'
import { StrictMode } from 'react'
import { vi } from 'vitest'
import App from '../App'
import CardsPage from '../app/cards/page'
import LibraryPage from '../app/library/page'
import StudioPage from '../app/page'
import StudioSetupPage from '../app/studio-setup/page'

vi.mock('next/navigation', async (importOriginal) => {
  const navigation = await importOriginal<typeof import('next/navigation')>()
  return { ...navigation, usePathname: vi.fn(), useRouter: vi.fn() }
})

const pages = {
  '/': StudioPage,
  '/cards': CardsPage,
  '/library': LibraryPage,
  '/studio-setup': StudioSetupPage,
}

export function workspaceAt(path: keyof typeof pages) {
  vi.mocked(usePathname).mockReturnValue(path)
  const Page = pages[path]
  return <App><Page /></App>
}

export function mockWorkspaceRouter() {
  const router = {
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    bfcacheId: 'test',
  }
  vi.mocked(useRouter).mockReturnValue(router)
  return router
}

export function renderWorkspace(initialPath: keyof typeof pages, strict = false) {
  // Routing stays mocked here. A rerender represents a pathname committed by Next.
  const { push } = mockWorkspaceRouter()
  const workspace = workspaceAt(initialPath)
  const mounted = render(strict ? <StrictMode>{workspace}</StrictMode> : workspace)

  return {
    ...mounted,
    push,
    navigateTo(path: keyof typeof pages) {
      const next = workspaceAt(path)
      mounted.rerender(strict ? <StrictMode>{next}</StrictMode> : next)
    },
  }
}
