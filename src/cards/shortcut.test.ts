import { describe, expect, it } from 'vitest'
import { getCardToolShortcut, isDrawShortcut } from './shortcut'

function shortcutOn(target: HTMLElement, options: KeyboardEventInit = {}) {
  let matches = false
  target.addEventListener('keydown', (event) => { matches = isDrawShortcut(event) }, { once: true })
  target.dispatchEvent(new KeyboardEvent('keydown', {
    code: 'KeyC', key: 'C', altKey: true, shiftKey: true, bubbles: true, cancelable: true, ...options,
  }))
  return matches
}

describe('draw shortcut', () => {
  it('recognises Alt+Shift+C outside editable controls', () => {
    expect(shortcutOn(document.createElement('button'))).toBe(true)
  })

  it.each(['input', 'textarea', 'select'])('ignores %s controls', (tag) => {
    expect(shortcutOn(document.createElement(tag))).toBe(false)
  })

  it('ignores nested editable content and custom textboxes', () => {
    const editor = document.createElement('div')
    editor.setAttribute('contenteditable', 'true')
    const child = document.createElement('span')
    editor.append(child)
    expect(shortcutOn(child)).toBe(false)
    editor.removeAttribute('contenteditable')
    editor.setAttribute('role', 'textbox')
    expect(shortcutOn(child)).toBe(false)
  })

  it.each([
    { altKey: false }, { shiftKey: false }, { ctrlKey: true }, { metaKey: true },
    { repeat: true }, { isComposing: true }, { code: 'KeyD' },
  ])('ignores an unrelated or unsafe key event: %j', (options) => {
    expect(shortcutOn(document.createElement('div'), options)).toBe(false)
  })

  it('respects a previously handled event', () => {
    const target = document.createElement('div')
    target.addEventListener('keydown', (event) => event.preventDefault())
    expect(shortcutOn(target)).toBe(false)
  })
})

describe('focused card shortcuts', () => {
  function actionOn(target: HTMLElement, tool: HTMLElement, options: KeyboardEventInit) {
    let action: 'draw' | 'pin' | null = null
    target.addEventListener('keydown', (event) => { action = getCardToolShortcut(event, tool) }, { once: true })
    target.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...options }))
    return action
  }

  it('recognises Space and P only on the card tool itself', () => {
    const tool = document.createElement('section')
    expect(actionOn(tool, tool, { code: 'Space' })).toBe('draw')
    expect(actionOn(tool, tool, { code: 'KeyP' })).toBe('pin')
    expect(actionOn(document.body, tool, { code: 'Space' })).toBeNull()
    const button = document.createElement('button')
    tool.append(button)
    expect(actionOn(button, tool, { code: 'Space' })).toBeNull()
  })

  it.each([
    { repeat: true }, { isComposing: true }, { ctrlKey: true }, { metaKey: true },
    { altKey: true }, { shiftKey: true }, { code: 'KeyF' },
  ])('ignores unsafe or unrelated card events: %j', (options) => {
    const tool = document.createElement('section')
    expect(actionOn(tool, tool, { code: 'KeyP', ...options })).toBeNull()
  })

  it('respects handled events and an editable tool', () => {
    const tool = document.createElement('section')
    tool.setAttribute('contenteditable', 'true')
    expect(actionOn(tool, tool, { code: 'Space' })).toBeNull()
    tool.removeAttribute('contenteditable')
    tool.addEventListener('keydown', (event) => event.preventDefault())
    expect(actionOn(tool, tool, { code: 'Space' })).toBeNull()
  })
})
