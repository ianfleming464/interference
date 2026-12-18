import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('workspace selection', () => {
  it('opens Studio by default and offers four workspaces without navigation chrome', () => {
    render(<App />)
    expect(screen.getByRole('main')).toHaveAccessibleName('Studio')
    expect(screen.getByRole('heading', { name: 'No active experiment' })).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Classic card' })).not.toBeInTheDocument()
    const selector = screen.getByRole('combobox', { name: 'Workspace' })
    expect(selector).toHaveValue('studio')
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['Studio', 'Cards', 'Library', 'Studio Setup'])
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
  })

  it.each([
    ['#studio', 'studio', 'Studio'],
    ['#cards', 'cards', 'Cards'],
    ['#library', 'library', 'Library'],
    ['#studio-setup', 'studio-setup', 'Studio Setup'],
    ['#unknown', 'studio', 'Studio'],
  ])('opens %s directly and selects the correct workspace', (hash, id, label) => {
    window.history.replaceState(null, '', hash)
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(label)
    expect(screen.getByRole('combobox', { name: 'Workspace' })).toHaveValue(id)
    expect(document.title).toBe(`${label} · Interference`)
  })

  it('changes the URL and accessible workspace name through the selector', async () => {
    const user = userEvent.setup()
    render(<App />)
    for (const [id, label] of [['cards', 'Cards'], ['library', 'Library'], ['studio-setup', 'Studio Setup'], ['studio', 'Studio']]) {
      await user.selectOptions(screen.getByRole('combobox', { name: 'Workspace' }), id)
      await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName(label))
      expect(window.location.hash).toBe(`#${id}`)
    }
  })

  it('restores selected workspaces through native Back and Forward history', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#studio')
    render(<App />)
    await user.selectOptions(screen.getByRole('combobox', { name: 'Workspace' }), 'cards')
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Cards'))
    await user.selectOptions(screen.getByRole('combobox', { name: 'Workspace' }), 'library')
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Library'))
    act(() => window.history.back())
    await waitFor(() => expect(screen.getByRole('combobox', { name: 'Workspace' })).toHaveValue('cards'))
    act(() => window.history.forward())
    await waitFor(() => expect(screen.getByRole('combobox', { name: 'Workspace' })).toHaveValue('library'))
  })

  it('lets the keyboard skip to the workspace without changing the route', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#library')
    render(<App />)
    await user.tab()
    expect(screen.getByRole('link', { name: 'Skip to workspace' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('main')).toHaveFocus()
    expect(window.location.hash).toBe('#library')
  })
})
