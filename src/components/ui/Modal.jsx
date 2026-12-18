import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useGSAP } from '../../lib/gsap'
import { MotionPreset } from '../../core/registry/MotionPreset'
import { setScrollLocked } from '../../lib/lenis'
import Icon from './Icon'

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

/**
 * Accessible dialog: portal, scroll lock, focus trap, Esc / scrim to close,
 * focus restored to the opener on close. Renders nothing when `open` is false.
 */
export default function Modal({ open, onClose, title, description, children, wide = false }) {
  if (!open) return null
  return <ModalDialog onClose={onClose} title={title} description={description} wide={wide}>{children}</ModalDialog>
}

function ModalDialog({ onClose, title, description, wide, children }) {
  const root = useRef(null)
  const scrim = useRef(null)
  const panel = useRef(null)

  useGSAP(() => { MotionPreset.modalIn(scrim.current, panel.current) }, { scope: root })

  useEffect(() => {
    const opener = document.activeElement
    setScrollLocked(true)
    const first = panel.current?.querySelector('[data-autofocus]') ?? panel.current?.querySelector(FOCUSABLE)
    first?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); return }
      if (e.key !== 'Tab') return
      const nodes = [...panel.current.querySelectorAll(FOCUSABLE)]
      if (!nodes.length) return
      const firstEl = nodes[0]
      const lastEl = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus() }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      setScrollLocked(false)
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [onClose])

  return createPortal(
    <div ref={root} className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div ref={scrim} className="modal-scrim absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel} role="dialog" aria-modal="true" aria-label={title}
        data-lenis-prevent
        className={`relative max-h-[92vh] w-full overflow-y-auto rounded-t-[24px] bg-paper p-6 shadow-2xl sm:rounded-[24px] sm:p-10 ${wide ? 'max-w-2xl' : 'max-w-xl'}`}
      >
        <button type="button" onClick={onClose} aria-label="Close dialog"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-line hover:bg-ink hover:text-paper">
          <Icon name="close" size={18} />
        </button>
        <h2 className="display-md pr-12">{title}</h2>
        {description && <p className="mt-3 text-ink-soft">{description}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
