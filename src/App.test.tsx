import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('workspace navigation', () => {
  it('opens Studio by default and exposes four native navigation links', () => {
    render(<App />)

    expect(screen.getByRole('main')).toHaveAccessibleName('Studio')
    for (const name of ['Studio', 'Cards', 'Library', 'Studio Setup']) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', expect.stringMatching(/^#/))
    }
    expect(screen.getByRole('link', { name: 'Studio' })).toHaveAttribute('aria-current', 'page')
  })

  it.each([
    ['#studio', 'Studio'],
    ['#cards', 'Cards'],
    ['#library', 'Library'],
    ['#studio-setup', 'Studio Setup'],
    ['#unknown', 'Studio'],
  ])('opens %s directly with the correct current view', (hash, label) => {
    window.history.replaceState(null, '', hash)
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(label)
    expect(screen.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page')
    expect(document.title).toBe(`${label} · Interference`)
  })

  it('navigates through every view and updates the current-page marker', async () => {
    const user = userEvent.setup()
    render(<App />)

    for (const name of ['Cards', 'Library', 'Studio Setup', 'Studio']) {
      await user.click(screen.getByRole('link', { name }))
      await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName(name))
      const currentLinks = screen.getAllByRole('link').filter((link) => link.hasAttribute('aria-current'))
      expect(currentLinks).toHaveLength(1)
      expect(currentLinks[0]).toHaveAccessibleName(name)
    }
  })

  it('restores views through native back and forward history', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#studio')
    render(<App />)

    await user.click(screen.getByRole('link', { name: 'Cards' }))
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Cards'))
    await user.click(screen.getByRole('link', { name: 'Library' }))
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Library'))

    act(() => window.history.back())
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Cards'))
    act(() => window.history.forward())
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Library'))
  })

  it('lets the keyboard skip to the workspace without changing the view or URL', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#library')
    render(<App />)

    await user.tab()
    expect(screen.getByRole('link', { name: 'Skip to workspace' })).toHaveFocus()
    await user.keyboard('{Enter}')

    expect(screen.getByRole('main')).toHaveFocus()
    expect(screen.getByRole('main')).toHaveAccessibleName('Library')
    expect(window.location.hash).toBe('#library')
  })
})
