import { act, fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWorkspace } from '../test/workspace'

const fetchChat = vi.fn<typeof fetch>()

function deferredReply() {
  let complete!: (response: Response) => void
  const pending = new Promise<Response>((resolve) => { complete = resolve })
  fetchChat.mockReturnValueOnce(pending)
  return complete
}

function composer() {
  return screen.getByRole('textbox', { name: 'Message' })
}

function transcript() {
  return within(screen.getByRole('log', { name: 'Conversation transcript' }))
}

beforeEach(() => {
  fetchChat.mockReset()
  vi.stubGlobal('fetch', fetchChat)
})

afterEach(() => vi.unstubAllGlobals())

describe('Studio conversation', () => {
  it('sends multiline messages via the keyboard, announces progress and allows one active request', async () => {
    const user = userEvent.setup()
    const complete = deferredReply()
    renderWorkspace('/', true)
    await user.type(composer(), 'Shape the loop{Enter}Keep the kick')
    expect(fetchChat).not.toHaveBeenCalled()

    fireEvent.keyDown(composer(), { key: 'Enter', ctrlKey: true, isComposing: true })
    expect(fetchChat).not.toHaveBeenCalled()
    await user.keyboard('{Control>}{Enter}{/Control}')
    await user.keyboard('{Meta>}{Enter}{/Meta}')

    expect(fetchChat).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Waiting for a reply…')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled()
    expect(composer()).toHaveFocus()
    expect(JSON.parse(String(fetchChat.mock.calls[0][1]?.body))).toEqual({
      messages: [{ role: 'user', content: 'Shape the loop\nKeep the kick' }],
    })

    await act(async () => complete(Response.json({ reply: 'Mute the pads for two bars.' })))
    expect(transcript().getByText('Mute the pads for two bars.')).toBeInTheDocument()
    expect(screen.queryByText('Waiting for a reply…')).not.toBeInTheDocument()
  })

  it('keeps the active request across the drawer and Cards, then restores the transcript and draft', async () => {
    const user = userEvent.setup()
    const complete = deferredReply()
    const { navigateTo } = renderWorkspace('/')
    await user.type(composer(), 'Resample this chord')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    const signal = fetchChat.mock.calls[0][1]?.signal

    await user.click(screen.getByRole('button', { name: 'Draw a card' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Draw a card' })).toHaveFocus()

    navigateTo('/cards')
    expect(screen.queryByRole('textbox', { name: 'Message' })).not.toBeInTheDocument()
    expect(signal?.aborted).toBe(false)
    await act(async () => complete(Response.json({ reply: 'Reverse the printed tail.' })))

    navigateTo('/')
    expect(transcript().getByText('Resample this chord')).toBeInTheDocument()
    expect(transcript().getByText('Reverse the printed tail.')).toBeInTheDocument()
    await user.type(composer(), 'What next?')
    navigateTo('/cards')
    navigateTo('/')
    expect(composer()).toHaveValue('What next?')
    expect(fetchChat).toHaveBeenCalledTimes(1)
  })

  it('retries the same request after failure and passes both roles on a follow-up', async () => {
    const user = userEvent.setup()
    fetchChat.mockRejectedValueOnce(new TypeError('Connection failed'))
    fetchChat.mockResolvedValueOnce(Response.json({ reply: 'Print eight bars to a new track.' }))
    fetchChat.mockResolvedValueOnce(Response.json({ reply: 'Use only bars three and four.' }))
    renderWorkspace('/')
    await user.type(composer(), 'How should I resample this?')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Studio couldn’t get a reply')

    await user.click(screen.getByRole('button', { name: 'Retry' }))
    expect(await transcript().findByText('Print eight bars to a new track.')).toBeInTheDocument()
    expect(transcript().getAllByText('How should I resample this?')).toHaveLength(1)
    expect(fetchChat.mock.calls[1][1]?.body).toBe(fetchChat.mock.calls[0][1]?.body)

    await user.type(composer(), 'Which bars?')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(await transcript().findByText('Use only bars three and four.')).toBeInTheDocument()
    expect(JSON.parse(String(fetchChat.mock.calls[2][1]?.body))).toEqual({
      messages: [
        { role: 'user', content: 'How should I resample this?' },
        { role: 'assistant', content: 'Print eight bars to a new track.' },
        { role: 'user', content: 'Which bars?' },
      ],
    })
  })

  it('lets the musician edit the failed message and keeps Cards available after a setup error', async () => {
    const user = userEvent.setup()
    fetchChat.mockResolvedValueOnce(Response.json({ error: 'not_configured' }, { status: 503 }))
    fetchChat.mockResolvedValueOnce(Response.json({ reply: 'Try a simpler drum pattern.' }))
    const { navigateTo } = renderWorkspace('/')
    await user.type(composer(), 'Too many tracks')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('OPENAI_API_KEY')

    navigateTo('/cards')
    expect(screen.getByRole('region', { name: 'Classic card' })).toBeInTheDocument()
    navigateTo('/')
    await user.click(screen.getByRole('button', { name: 'Edit message' }))
    expect(composer()).toHaveValue('Too many tracks')
    expect(composer()).toHaveFocus()
    await user.clear(composer())
    await user.type(composer(), 'Too many drum tracks')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(await transcript().findByText('Try a simpler drum pattern.')).toBeInTheDocument()
    expect(transcript().queryByText('Too many tracks')).not.toBeInTheDocument()
  })

  it('aborts a pending request on confirmed reset and ignores its late reply', async () => {
    const user = userEvent.setup()
    const confirmReset = vi.spyOn(window, 'confirm').mockReturnValue(true)
    const oldReply = deferredReply()
    const newReply = deferredReply()
    renderWorkspace('/')
    await user.type(composer(), 'Old conversation')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    await user.click(screen.getByRole('button', { name: 'New conversation' }))

    expect(confirmReset).toHaveBeenCalledOnce()
    expect(fetchChat.mock.calls[0][1]?.signal?.aborted).toBe(true)
    expect(transcript().queryByText('Old conversation')).not.toBeInTheDocument()
    expect(composer()).toHaveFocus()
    await user.type(composer(), 'Fresh conversation')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    await act(async () => oldReply(Response.json({ reply: 'Late reply' })))
    expect(screen.getByText('Waiting for a reply…')).toBeInTheDocument()
    expect(transcript().queryByText('Late reply')).not.toBeInTheDocument()
    await act(async () => newReply(Response.json({ reply: 'Fresh reply' })))
    expect(transcript().getByText('Fresh reply')).toBeInTheDocument()
  })

  it('keeps the transcript and pending request when reset is cancelled', async () => {
    const user = userEvent.setup()
    const confirmReset = vi.spyOn(window, 'confirm').mockReturnValue(false)
    const complete = deferredReply()
    renderWorkspace('/')
    await user.type(composer(), 'Keep this conversation')
    await user.click(screen.getByRole('button', { name: 'Send' }))

    const resetButton = screen.getByRole('button', { name: 'New conversation' })
    await user.click(resetButton)

    expect(confirmReset).toHaveBeenCalledOnce()
    expect(resetButton).toHaveFocus()
    expect(transcript().getByText('Keep this conversation')).toBeInTheDocument()
    expect(screen.getByText('Waiting for a reply…')).toBeInTheDocument()
    expect(fetchChat.mock.calls[0][1]?.signal?.aborted).toBe(false)
    await act(async () => complete(Response.json({ reply: 'Keep this reply too.' })))
    expect(transcript().getByText('Keep this reply too.')).toBeInTheDocument()
  })

  it('asks before clearing an unsent draft and keeps it if reset is cancelled', async () => {
    const user = userEvent.setup()
    const confirmReset = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true)
    renderWorkspace('/')
    const resetButton = screen.getByRole('button', { name: 'New conversation' })
    expect(resetButton).toBeDisabled()
    await user.type(composer(), 'An unsent idea')

    await user.click(resetButton)
    expect(confirmReset).toHaveBeenCalledOnce()
    expect(composer()).toHaveValue('An unsent idea')

    await user.click(resetButton)
    expect(confirmReset).toHaveBeenCalledTimes(2)
    expect(composer()).toHaveValue('')
    expect(composer()).toHaveFocus()
    expect(resetButton).toBeDisabled()
    expect(fetchChat).not.toHaveBeenCalled()
  })

  it('shows when history is omitted and leaves earlier messages visible', async () => {
    const user = userEvent.setup()
    renderWorkspace('/')
    for (let turn = 0; turn < 7; turn += 1) {
      fetchChat.mockResolvedValueOnce(Response.json({ reply: `Reply ${turn}` }))
      await user.type(composer(), `Message ${turn}`)
      await user.click(screen.getByRole('button', { name: 'Send' }))
      await transcript().findByText(`Reply ${turn}`)
    }

    expect(screen.getByText(/Earlier messages were left out/)).toBeInTheDocument()
    expect(transcript().getByText('Message 0')).toBeInTheDocument()
    const sent = String(fetchChat.mock.calls[6][1]?.body)
    expect(sent).not.toContain('Message 0')
    expect(sent).toContain('Message 1')
    expect(sent).toContain('Message 6')
  })
})
