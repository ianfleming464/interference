import { StrictMode } from 'react'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from '../App'
import { classicDeck } from './deck'
import { favouritesKey } from './favouritesStorage'

function drawer() {
  return screen.getByRole('complementary', { name: 'Classic card' })
}

function prompt() {
  return within(drawer()).getByTestId('card-prompt')
}

describe('classic card workflow', () => {
  it('draws without repeats and keeps the workspace, URL and view navigation intact', async () => {
    const user = userEvent.setup()
    render(<App />)
    const workspace = screen.getByRole('main')

    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    expect(screen.getByRole('heading', { name: 'Classic card' })).toHaveFocus()
    const first = prompt().textContent
    await user.click(screen.getByRole('button', { name: 'Draw another' }))
    expect(prompt().textContent).not.toBe(first)
    await user.click(screen.getByRole('button', { name: 'Favourite' }))
    expect(screen.getByRole('button', { name: 'Unfavourite' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('main')).toBe(workspace)
    expect(window.location.hash).toBe('')

    const current = prompt().textContent
    await user.click(screen.getByRole('link', { name: 'Library' }))
    await waitFor(() => expect(workspace).toHaveAccessibleName('Library'))
    expect(prompt().textContent).toBe(current)
    await user.click(screen.getByRole('button', { name: 'Close card' }))
    expect(window.location.hash).toBe('#library')
    expect(screen.getByRole('main')).toBe(workspace)
    expect(screen.getByRole('button', { name: 'Draw a card' })).toHaveFocus()
  })

  it('reopens the current card, restores focus on Escape and shares favourites with the drawer', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#cards')
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Draw a classic card' }))
    const text = prompt().textContent
    await user.click(screen.getByRole('button', { name: 'Favourite' }))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Draw a classic card' })).toHaveFocus()

    await user.click(screen.getByRole('button', { name: 'Open current card' }))
    expect(prompt().textContent).toBe(text)
    await user.click(screen.getByRole('button', { name: 'Close card' }))
    const favourites = screen.getByRole('region', { name: 'Favourite cards' })
    await user.click(within(favourites).getByRole('button', { name: /^Open card:/ }))
    expect(prompt().textContent).toBe(text)
    await user.click(screen.getByRole('button', { name: 'Unfavourite' }))
    expect(within(favourites).queryByRole('list')).not.toBeInTheDocument()
  })

  it('restores saved favourites on a fresh mount and persists removals', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#cards')
    const firstMount = render(<App />)
    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    const text = prompt().textContent
    await user.click(screen.getByRole('button', { name: 'Favourite' }))
    firstMount.unmount()

    render(<App />)
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument()
    const favourites = screen.getByRole('region', { name: 'Favourite cards' })
    expect(within(favourites).getByText(text ?? '')).toBeInTheDocument()
    await user.click(within(favourites).getByRole('button', { name: /^Remove favourite:/ }))
    expect(JSON.parse(window.localStorage.getItem(favouritesKey) ?? '').ids).toEqual([])
    expect(screen.getByRole('heading', { name: 'Favourite cards' })).toHaveFocus()
  })

  it('keeps in-memory favourites usable when saving fails and shows the limitation', async () => {
    const user = userEvent.setup()
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('Full', 'QuotaExceededError') })
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    await user.click(screen.getByRole('button', { name: 'Favourite' }))
    expect(within(drawer()).getByRole('status')).toHaveTextContent('only until you reload')
    expect(screen.getByRole('button', { name: 'Unfavourite' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Draw another' }))
    expect(prompt()).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Cards' }))
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Cards'))
    expect(within(screen.getByRole('region', { name: 'Favourite cards' })).getByRole('list')).toBeInTheDocument()
  })

  it('continues drawing after corrupt saved data and reports the recovery', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(favouritesKey, '{broken')
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    expect(within(drawer()).getByRole('status')).toHaveTextContent('could not be read')
    await user.click(screen.getByRole('button', { name: 'Favourite' }))
    expect(within(drawer()).queryByRole('status')).not.toBeInTheDocument()
  })

  it('falls back to the global draw button when the original opener is removed by navigation', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#cards')
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Draw a classic card' }))
    await user.click(screen.getByRole('link', { name: 'Studio' }))
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Studio'))
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Draw a card' })).toHaveFocus()
  })

  it('registers one active shortcut in StrictMode and ignores typing controls', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0)
    const mounted = render(<StrictMode><App /></StrictMode>)
    const key = { code: 'KeyC', key: 'C', altKey: true, shiftKey: true }
    fireEvent.keyDown(window, key)
    expect(prompt()).toHaveTextContent(classicDeck[0]?.text ?? '')
    // Count random calls to detect duplicate listeners even when React batches updates.
    fireEvent.keyDown(window, key)
    expect(prompt()).toHaveTextContent(classicDeck[1]?.text ?? '')
    expect(random).toHaveBeenCalledTimes(2)
    const input = document.createElement('input')
    document.body.append(input)
    fireEvent.keyDown(input, key)
    expect(prompt()).toHaveTextContent(classicDeck[1]?.text ?? '')
    input.remove()
    mounted.unmount()
    expect(fireEvent.keyDown(window, key)).toBe(true)
  })
})
