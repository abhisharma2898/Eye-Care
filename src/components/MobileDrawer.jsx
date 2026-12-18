import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigation } from '../hooks/useClinicData'
import { useAppointmentModal } from '../hooks/useAppointmentModal'
import { setScrollLocked } from '../lib/lenis'
import Icon from './ui/Icon'
import BranchCallLinks from './ui/BranchCallLinks'

/** Slide-in navigation for < lg screens. Built from the same RouteRegistry tree as the header. */
export default function MobileDrawer({ open, onClose }) {
  const { header } = useNavigation()
  const { openAppointment } = useAppointmentModal()
  const [expanded, setExpanded] = useState(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    setScrollLocked(true)
    closeBtn.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      setScrollLocked(false)
    }
  }, [open, onClose])

  return (
    <div
      id="mobile-drawer"
      className={`fixed inset-0 z-[90] lg:hidden ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open} inert={!open}
    >
      <div
        className={`modal-scrim absolute inset-0 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <aside
        data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu"
        className={`absolute right-0 top-0 flex h-full w-[min(420px,100%)] flex-col overflow-y-auto bg-paper p-6 shadow-2xl transition-transform duration-500 [transition-timing-function:var(--ease-out)] ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between">
          <span className="eyebrow">Menu</span>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-line">
            <Icon name="close" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-8 flex-1">
          <ul>
            {header.map(({ page, children }) => (
              <li key={page.id} className="border-t border-line">
                <div className="flex items-center justify-between">
                  <Link to={page.path} className="font-display block flex-1 py-4 text-3xl font-light tracking-tight">
                    {page.label}
                  </Link>
                  {children.length > 0 && (
                    <button
                      type="button" aria-label={`Toggle ${page.label} links`}
                      aria-expanded={expanded === page.id}
                      onClick={() => setExpanded(expanded === page.id ? null : page.id)}
                      className="grid h-10 w-10 place-items-center rounded-full border border-line"
                    >
                      <Icon name="chevron" size={16} className={`transition-transform ${expanded === page.id ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>
                {children.length > 0 && (
                  <div className="expand" data-open={expanded === page.id}>
                    <div>
                      <ul className="pb-4 pl-1">
                        {children.map((c) => (
                          <li key={c.id}>
                            <Link to={c.path} className="flex items-center gap-3 py-2.5 text-ink-soft">
                              <Icon name={c.meta.iconKey ?? 'eye'} size={18} /> {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 space-y-4 border-t border-line pt-6">
          <button type="button" className="btn btn-primary w-full justify-center"
            onClick={() => { onClose(); openAppointment() }}>
            Book a visit
          </button>
          <BranchCallLinks variant="buttons" className="[&>a]:w-full [&>a]:justify-center" />
        </div>
      </aside>
    </div>
  )
}
