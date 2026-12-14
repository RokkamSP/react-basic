import { useEffect, useRef, useState } from 'react'
import './style.css'

function Overlays() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [popoverOpen, setPopoverOpen] = useState(false)
  const dialogRef = useRef(null)
  const dialogTriggerRef = useRef(null)
  const popoverRef = useRef(null)
  const popoverTriggerRef = useRef(null)

  useEffect(() => {
    if (!dialogOpen) return undefined

    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    dialog.querySelector('[data-dialog-close]')?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setDialogOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      if (!focusable.length) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [dialogOpen])

  useEffect(() => {
    if (!popoverOpen) return undefined

    function handlePointerDown(event) {
      if (!popoverRef.current?.contains(event.target) && !popoverTriggerRef.current?.contains(event.target)) {
        setPopoverOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setPopoverOpen(false)
        popoverTriggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [popoverOpen])

  function closeDialog() {
    setDialogOpen(false)
    dialogTriggerRef.current?.focus()
  }

  return (
    <div className="overlays-demo">
      <div className="overlay-launchers">
        <div className="overlay-launcher">
          <p>Modal dialog</p>
          <button ref={dialogTriggerRef} className="overlay-primary" type="button" onClick={() => { setPopoverOpen(false); setDialogOpen(true) }}>Open dialog</button>
        </div>
        <div className="overlay-launcher popover-anchor">
          <p>Anchored popover</p>
          <button
            ref={popoverTriggerRef}
            className="overlay-secondary"
            type="button"
            aria-expanded={popoverOpen}
            aria-controls="quick-popover"
            onClick={() => setPopoverOpen((open) => !open)}
          >
            {popoverOpen ? 'Close popover' : 'Open popover'}
          </button>
          {popoverOpen && (
            <div className="demo-popover" id="quick-popover" ref={popoverRef} role="dialog" aria-label="Popover content">
              <strong>Popover content</strong>
              <p>Dismiss with Escape or by clicking outside this panel.</p>
            </div>
          )}
        </div>
      </div>

      {dialogOpen && (
        <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog() }}>
          <section className="demo-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex={-1}>
            <div className="dialog-heading">
              <h3 id="dialog-title">Dialog</h3>
              <button data-dialog-close type="button" aria-label="Close dialog" onClick={closeDialog}>×</button>
            </div>
            <p>This modal traps keyboard focus, closes on Escape or backdrop click, and restores focus when dismissed.</p>
            <div className="dialog-actions">
              <button className="overlay-secondary" type="button" onClick={closeDialog}>Cancel</button>
              <button className="overlay-primary" type="button" onClick={closeDialog}>Confirm</button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default Overlays