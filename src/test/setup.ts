import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom lacks dialog APIs. This shim exposes open/close state only;
// native modality, inertness and focus trapping still require browser review.
if (typeof HTMLDialogElement !== 'undefined' && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', '') }
  HTMLDialogElement.prototype.close = function () { this.removeAttribute('open') }
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  if (typeof window !== 'undefined') {
    window.localStorage.clear()
    window.history.replaceState(null, '', '/')
  }
})
