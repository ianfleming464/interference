import { useEffect, useRef } from 'react'
import type { ReactNode, RefObject } from 'react'

type CardDialogProps = {
  cardTool: RefObject<HTMLElement | null>
  fallbackFocus: RefObject<HTMLElement | null>
  onClose: () => void
  onCancel: () => void
  children: ReactNode
}

export default function CardDialog({ cardTool, fallbackFocus, onClose, onCancel, children }: CardDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    const fallbackElement = fallbackFocus.current
    element.showModal()
    cardTool.current?.focus()
    return () => {
      element.close()
      if (document.activeElement === document.body && fallbackElement?.isConnected) fallbackElement.focus()
    }
  }, [cardTool, fallbackFocus])

  return (
    <dialog ref={dialog} className="card-dialog" aria-modal="true" aria-labelledby="card-dialog-title" onCancel={(event) => {
      event.preventDefault()
      onCancel()
    }}>
      <div className="drawer-heading card-dialog-heading">
        <h2 id="card-dialog-title">Creative constraint card</h2>
        <button type="button" className="hardware-button" onClick={onClose}>Close card</button>
      </div>
      {children}
    </dialog>
  )
}
