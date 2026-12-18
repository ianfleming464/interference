export function isDrawShortcut(event: KeyboardEvent): boolean {
  if (event.defaultPrevented || event.isComposing || event.repeat || event.ctrlKey || event.metaKey
    || !event.altKey || !event.shiftKey || event.code !== 'KeyC') return false

  const target = event.target
  if (target instanceof Element && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) {
    return false
  }
  return true
}
