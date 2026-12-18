import { describe, expect, it } from 'vitest'
import { isDrawShortcut } from './shortcut'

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
