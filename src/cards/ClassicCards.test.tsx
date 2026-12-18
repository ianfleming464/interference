import { StrictMode } from 'react'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { classicDeck } from './deck'
import { favouritesKey } from './favouritesStorage'

function cardTool() { return screen.getByRole('region', { name: 'Classic card' }) }
function prompt() { return screen.getByTestId('card-prompt') }
function pins() { return screen.getByRole('region', { name: 'Pinned cards' }) }
function dialog() { return screen.getByRole('dialog', { name: 'Creative constraint card' }) }

beforeEach(() => { window.history.replaceState(null, '', '#cards') })

describe('hybrid card workflow', () => {
  it('starts on a real indexed card in Cards without a random draw or automatic focus', () => {
    const random = vi.spyOn(Math, 'random')
    render(<App />)
    expect(prompt()).toHaveTextContent(classicDeck[0]?.text ?? '')
    expect(within(cardTool()).getByText('Card 001')).toBeInTheDocument()
    expect(cardTool()).not.toHaveFocus()
    expect(random).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('draws without repeats and retains the card/pins when leaving and returning to Cards', async () => {
    const user = userEvent.setup()
    render(<App />)
    const workspace = screen.getByRole('main')
    const first = prompt().textContent
    await user.click(screen.getByRole('button', { name: 'Draw another card' }))
    expect(prompt().textContent).not.toBe(first)
    await user.click(screen.getByRole('button', { name: 'Pin card' }))
    const current = prompt().textContent
    await user.selectOptions(screen.getByRole('combobox', { name: 'Workspace' }), 'library')
    await waitFor(() => expect(workspace).toHaveAccessibleName('Library'))
    expect(screen.queryByRole('region', { name: 'Classic card' })).not.toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.selectOptions(screen.getByRole('combobox', { name: 'Workspace' }), 'cards')
    await waitFor(() => expect(workspace).toHaveAccessibleName('Cards'))
    expect(prompt().textContent).toBe(current)
    expect(screen.getByRole('button', { name: 'Unpin card' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('main')).toBe(workspace)
  })

  it.each(['studio', 'library', 'studio-setup'])('opens a temporary card drawer from %s without replacing its workspace', async (id) => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', `#${id}`)
    render(<App />)
    const workspace = screen.getByRole('main')
    const content = within(workspace).getByRole('heading', { level: 2 })
    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    expect(dialog()).toHaveAttribute('open')
    expect(cardTool()).toHaveFocus()
    expect(screen.getByRole('main')).toBe(workspace)
    expect(content).toBeInTheDocument()
    expect(window.location.hash).toBe(`#${id}`)
    await user.click(within(dialog()).getByRole('button', { name: 'Close card' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Draw a card' })).toHaveFocus()
    expect(content).toBeInTheDocument()
    expect(window.location.hash).toBe(`#${id}`)
  })

  it('closes the nested pin tray before the card drawer on Escape', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#studio')
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    await user.click(within(dialog()).getByRole('button', { name: 'Pinned cards' }))
    expect(screen.getByRole('heading', { name: 'Pinned cards' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('region', { name: 'Pinned cards' })).not.toBeInTheDocument()
    expect(dialog()).toBeInTheDocument()
    expect(within(dialog()).getByRole('button', { name: 'Pinned cards' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Draw a card' })).toHaveFocus()
  })

  it('handles the native dialog cancel event and dismisses on history navigation', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '#studio')
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    await user.click(within(dialog()).getByRole('button', { name: 'Pinned cards' }))
    fireEvent(dialog(), new Event('cancel', { bubbles: false, cancelable: true }))
    expect(dialog()).toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Pinned cards' })).not.toBeInTheDocument()
    fireEvent(dialog(), new Event('cancel', { bubbles: false, cancelable: true }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    const current = prompt().textContent
    act(() => { window.location.hash = '#cards' })
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Cards'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getAllByRole('region', { name: 'Classic card' })).toHaveLength(1)
    expect(prompt().textContent).toBe(current)
    await user.selectOptions(screen.getByRole('combobox', { name: 'Workspace' }), 'studio')
    await waitFor(() => expect(screen.getByRole('main')).toHaveAccessibleName('Studio'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('reopens a pinned card with its original index and focuses the card', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(favouritesKey, JSON.stringify({ version: 1, ids: ['perspective-02'] }))
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Pinned cards' }))
    await user.click(within(pins()).getByRole('button', { name: /^Open card:/ }))
    expect(within(cardTool()).getByText('Card 002')).toBeInTheDocument()
    expect(cardTool()).toHaveFocus()
    expect(screen.queryByRole('region', { name: 'Pinned cards' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Unpin card' })).toHaveAttribute('aria-pressed', 'true')
  })

  it.each(['decay-01', 'distance-01'])('reopens pinned card %s from a new category', async (id) => {
    const user = userEvent.setup()
    const card = classicDeck.find((item) => item.id === id)
    if (!card) throw new Error(`Missing new-category fixture: ${id}`)
    window.localStorage.setItem(favouritesKey, JSON.stringify({ version: 1, ids: [id] }))
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Pinned cards' }))
    await user.click(within(pins()).getByRole('button', { name: `Open card: ${card.text}` }))
    expect(prompt()).toHaveTextContent(card.text)
    expect(cardTool()).toHaveFocus()
    expect(screen.getByRole('button', { name: 'Unpin card' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('preserves existing favourites across mounts and persists removal', async () => {
    const user = userEvent.setup()
    const mounted = render(<App />)
    await user.click(screen.getByRole('button', { name: 'Pin card' }))
    const text = prompt().textContent
    mounted.unmount()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Pinned cards' }))
    expect(within(pins()).getByText(text ?? '')).toBeInTheDocument()
    await user.click(within(pins()).getByRole('button', { name: /^Unpin card:/ }))
    expect(JSON.parse(window.localStorage.getItem(favouritesKey) ?? '').ids).toEqual([])
    expect(screen.getByRole('heading', { name: 'Pinned cards' })).toHaveFocus()
    expect(screen.getByRole('button', { name: 'Pin card' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('keeps pins usable in memory if storage is full and keeps drawing available', async () => {
    const user = userEvent.setup()
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('Full', 'QuotaExceededError') })
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Pin card' }))
    expect(screen.getByRole('status')).toHaveTextContent('only until you reload')
    await user.click(screen.getByRole('button', { name: 'Draw another card' }))
    await user.click(screen.getByRole('button', { name: 'Pinned cards' }))
    expect(within(pins()).getByRole('list')).toBeInTheDocument()
  })

  it('recovers from malformed saved data without blocking drawing', async () => {
    const user = userEvent.setup()
    window.localStorage.setItem(favouritesKey, '{broken')
    render(<App />)
    expect(screen.getByRole('status')).toHaveTextContent('could not be read')
    const first = prompt().textContent
    await user.click(screen.getByRole('button', { name: 'Draw another card' }))
    expect(prompt().textContent).not.toBe(first)
    await user.click(screen.getByRole('button', { name: 'Pin card' }))
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('scopes Space/P to the focused card and keeps native button/select behaviour', async () => {
    const user = userEvent.setup()
    const random = vi.spyOn(Math, 'random').mockReturnValue(0)
    render(<App />)
    cardTool().focus()
    await user.keyboard(' ')
    expect(random).toHaveBeenCalledTimes(1)
    expect(cardTool()).toHaveFocus()
    await user.keyboard('p')
    expect(screen.getByRole('button', { name: 'Unpin card' })).toHaveAttribute('aria-pressed', 'true')
    screen.getByRole('button', { name: 'Draw another card' }).focus()
    await user.keyboard(' ')
    expect(random).toHaveBeenCalledTimes(2)
    screen.getByRole('combobox', { name: 'Workspace' }).focus()
    await user.keyboard('p ')
    fireEvent.keyDown(document.body, { key: ' ', code: 'Space' })
    expect(random).toHaveBeenCalledTimes(2)
  })

  it('opens the global drawer once in StrictMode and ignores editable targets', () => {
    window.history.replaceState(null, '', '#studio')
    const random = vi.spyOn(Math, 'random').mockReturnValue(0)
    const mounted = render(<StrictMode><App /></StrictMode>)
    const key = { code: 'KeyC', key: 'C', altKey: true, shiftKey: true }
    fireEvent.keyDown(window, key)
    expect(dialog()).toBeInTheDocument()
    expect(prompt()).toHaveTextContent(classicDeck[1]?.text ?? '')
    fireEvent.keyDown(window, key)
    expect(prompt()).toHaveTextContent(classicDeck[0]?.text ?? '')
    expect(random).toHaveBeenCalledTimes(2)
    const input = document.createElement('input')
    document.body.append(input)
    fireEvent.keyDown(input, key)
    expect(random).toHaveBeenCalledTimes(2)
    input.remove()
    mounted.unmount()
    expect(fireEvent.keyDown(window, key)).toBe(true)
  })
})
