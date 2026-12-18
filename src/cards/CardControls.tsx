import type { RefObject } from 'react'

type CardControlsProps = {
  pinned: boolean
  pinsOpen: boolean
  pinnedButton: RefObject<HTMLButtonElement | null>
  onDraw: () => void
  onPin: () => void
  onTogglePins: () => void
}

export default function CardControls({ pinned, pinsOpen, pinnedButton, onDraw, onPin, onTogglePins }: CardControlsProps) {
  return (
    <div className="card-controls">
      <button type="button" className="hardware-button primary-trigger" aria-label="Draw another card" onClick={onDraw}>
        <kbd aria-hidden="true">[SPACE]</kbd> Draw
      </button>
      <button type="button" className="hardware-button" aria-label={pinned ? 'Unpin card' : 'Pin card'} aria-pressed={pinned} onClick={onPin}>
        <kbd aria-hidden="true">[P]</kbd> {pinned ? 'Unpin' : 'Pin'}
      </button>
      <button ref={pinnedButton} type="button" className="hardware-button" aria-expanded={pinsOpen} aria-controls={pinsOpen ? 'pinned-cards' : undefined} onClick={onTogglePins}>Pinned cards</button>
    </div>
  )
}
