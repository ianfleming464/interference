function isEditableTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]') !== null
}

function shouldIgnore(event: KeyboardEvent): boolean {
  return event.defaultPrevented || event.isComposing || event.repeat || isEditableTarget(event.target)
}

export function isDrawShortcut(event: KeyboardEvent): boolean {
  return !shouldIgnore(event) && !event.ctrlKey && !event.metaKey
    && event.altKey && event.shiftKey && event.code === 'KeyC'
}

export function getCardToolShortcut(event: KeyboardEvent, tool: HTMLElement | null): 'draw' | 'pin' | null {
  if (!tool || event.target !== tool || shouldIgnore(event)
    || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return null
  if (event.code === 'Space') return 'draw'
  if (event.code === 'KeyP') return 'pin'
  return null
}
