import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { classicDeck } from './cards/deck'
import { favouritesKey } from './cards/favouritesStorage'
import { mockWorkspaceRouter, renderWorkspace, workspaceAt } from './test/workspace'

describe('workspace selection', () => {
  it('opens Studio by default and offers four workspaces without navigation chrome', () => {
    renderWorkspace('/')
    expect(screen.getByRole('main')).toHaveAccessibleName('Studio')
    expect(screen.getByRole('heading', { name: 'No active experiment' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Classic card' })).not.toBeInTheDocument()
    const selector = screen.getByRole('combobox', { name: 'Workspace' })
    expect(selector).toHaveValue('/')
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['Studio', 'Cards', 'Library', 'Studio Setup'])
    expect(screen.getByRole('link', { name: 'Open creative constraint cards' })).toHaveAttribute('href', '/cards')
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
  })

  it.each([
    ['/', 'Studio'],
    ['/cards', 'Cards'],
    ['/library', 'Library'],
    ['/studio-setup', 'Studio Setup'],
  ] as const)('shows the correct workspace at %s', (path, label) => {
    renderWorkspace(path)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(label)
    expect(screen.getByRole('combobox', { name: 'Workspace' })).toHaveValue(path)
  })

  it('requests navigation and reflects pathname changes in the persistent workspace', async () => {
    const user = userEvent.setup()
    const { push, navigateTo } = renderWorkspace('/')
    const workspace = screen.getByRole('main')
    for (const [path, label] of [['/cards', 'Cards'], ['/library', 'Library'], ['/studio-setup', 'Studio Setup'], ['/', 'Studio']] as const) {
      await user.selectOptions(screen.getByRole('combobox', { name: 'Workspace' }), path)
      expect(push).toHaveBeenLastCalledWith(path)
      navigateTo(path)
      expect(workspace).toHaveAccessibleName(label)
      expect(screen.getByRole('combobox', { name: 'Workspace' })).toHaveValue(path)
    }

    navigateTo('/studio-setup')
    expect(screen.getByRole('combobox', { name: 'Workspace' })).toHaveValue('/studio-setup')
    navigateTo('/')
    expect(screen.getByRole('combobox', { name: 'Workspace' })).toHaveValue('/')
    expect(push).toHaveBeenCalledTimes(4)
  })

  it('lets the keyboard skip to the workspace without requesting navigation', async () => {
    const user = userEvent.setup()
    const { push } = renderWorkspace('/library')
    await user.tab()
    expect(screen.getByRole('link', { name: 'Skip to workspace' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('main')).toHaveFocus()
    expect(push).not.toHaveBeenCalled()
  })

  it('hydrates the server-rendered first card before reading existing pins', () => {
    const existing = JSON.stringify({ version: 1, ids: ['perspective-01'] })
    window.localStorage.setItem(favouritesKey, existing)
    const read = vi.spyOn(Storage.prototype, 'getItem')
    const write = vi.spyOn(Storage.prototype, 'setItem')
    const onRecoverableError = vi.fn()
    mockWorkspaceRouter()
    const workspace = workspaceAt('/cards')
    const container = document.createElement('div')
    container.innerHTML = renderToString(workspace)
    document.body.append(container)
    expect(read).not.toHaveBeenCalled()
    expect(container.querySelector('[data-testid="card-prompt"]')).toHaveTextContent(classicDeck[0]?.text ?? '')

    render(workspace, { container, hydrate: true, onRecoverableError })

    expect(onRecoverableError).not.toHaveBeenCalled()
    expect(read).toHaveBeenCalledWith(favouritesKey)
    expect(write).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Unpin card' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.localStorage.getItem(favouritesKey)).toBe(existing)
  })
})
