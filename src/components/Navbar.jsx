import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useGSAP } from '../lib/gsap'
import { MotionPreset } from '../core/registry/MotionPreset'
import { useNavigation, useBranches } from '../hooks/useClinicData'
import Icon from './ui/Icon'
import MobileDrawer from './MobileDrawer'

/** Sticky header. Links come from RouteRegistry; the call dropdown from BranchRegistry. */
export default function Navbar() {
  const { header } = useNavigation()
  const branches = useBranches()
  const { pathname } = useLocation()
  const headerRef = useRef(null)
  const callRef = useRef(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerPath, setDrawerPath] = useState(pathname)
  const [callOpen, setCallOpen] = useState(false)
  const [menuId, setMenuId] = useState(null) // which header dropdown (e.g. Services) is open

  // Transparent → frosted glass on scroll (ScrollTrigger toggles a class; no React state) + magnetic call button.
  useGSAP(() => {
    MotionPreset.frostedHeader(headerRef.current)
    return MotionPreset.magnetic(headerRef.current)
  }, { scope: headerRef })

  const closeDrawer = useCallback(() => setDrawerOpen(false), [])
  if (drawerPath !== pathname) { setDrawerPath(pathname); setDrawerOpen(false); setCallOpen(false); setMenuId(null) }

  // Close the call menu on outside click / Escape.
  useEffect(() => {
    if (!callOpen) return undefined
    const onDown = (e) => { if (!callRef.current?.contains(e.target)) setCallOpen(false) }
    const onKey = (e) => e.key === 'Escape' && setCallOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [callOpen])

  return (
    <>
      <header ref={headerRef} className="site-header sticky top-0 z-50">
        <div className="wrap grid h-[var(--header-h)] grid-cols-[auto_1fr_auto] items-center gap-6">
          <Link to="/" className="flex items-center gap-3" aria-label="Bhardwaj Eye Care — home">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-deep text-white"><Icon name="eye" size={22} /></span>
            <span className="leading-none">
              <span className="block text-[1.2rem] font-extrabold tracking-tight text-ink">Bhardwaj</span>
              <span className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-accent">Eye Care</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden min-w-0 items-center justify-center gap-0.5 lg:flex xl:gap-1">
            {header.map(({ page, children }) => (
              <div
                key={page.id} className="group relative"
                onMouseEnter={() => children.length && setMenuId(page.id)}
                onMouseLeave={() => setMenuId(null)}
                onFocus={(e) => { if (children.length && e.target.matches(':focus-visible')) setMenuId(page.id) }}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenuId(null) }}
                onKeyDown={(e) => { if (e.key === 'Escape') setMenuId(null) }}
              >
                <NavLink
                  to={page.path} end={page.path === '/' || children.length === 0}
                  className={({ isActive }) =>
                    `inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-[0.9rem] font-medium transition-colors xl:px-3.5 hover:text-accent ${isActive ? 'text-accent' : 'text-ink'}`}
                >
                  {page.label}
                  {children.length > 0 && <Icon name="chevron" size={14} className={`transition-transform ${menuId === page.id ? 'rotate-180' : ''}`} />}
                </NavLink>

                {children.length > 0 && (
                  <div className={`absolute left-1/2 top-full w-[min(660px,90vw)] -translate-x-1/2 pt-3 transition duration-300 ${menuId === page.id ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'}`}>
                    <ul className="card-line grid gap-1 p-3 md:grid-cols-2">
                      {children.map((child) => (
                        <li key={child.id}>
                          <Link to={child.path} onClick={(e) => { setMenuId(null); e.currentTarget.blur() }} className="flex items-start gap-3 rounded-xl p-3 hover:bg-paper-2">
                            <span className="icon-ring mt-0.5 h-9 w-9 shrink-0"><Icon name={child.meta.iconKey ?? 'eye'} size={18} /></span>
                            <span>
                              <span className="block text-[0.9rem] font-semibold leading-snug text-ink">{child.label}</span>
                              {child.meta.description && <span className="mt-0.5 line-clamp-1 block text-sm text-ink-soft">{child.meta.description}</span>}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-3">
            <div ref={callRef} className="relative hidden sm:block">
              <button
                type="button" data-magnetic className="btn btn-primary" aria-haspopup="menu" aria-expanded={callOpen}
                onClick={() => setCallOpen((o) => !o)}
              >
                <Icon name="phone" size={17} /> Call us <Icon name="chevron" size={14} className={`transition-transform ${callOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`absolute right-0 top-full w-72 pt-3 transition duration-200 ${callOpen ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0'}`}>
                <ul role="menu" className="card-line p-2">
                  {branches.map((b) => (
                    <li key={b.id} role="none">
                      <a role="menuitem" href={b.getTelHref()} className="flex items-center gap-3 rounded-xl p-3 hover:bg-paper-2">
                        <span className="icon-ring h-10 w-10 shrink-0"><Icon name="phone" size={18} /></span>
                        <span>
                          <span className="block text-sm font-semibold text-ink">{b.city} branch</span>
                          <span className="tnum block text-[0.95rem] text-accent">{b.getDisplayPhone()}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              type="button" className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-white lg:hidden"
              aria-label="Open menu" aria-expanded={drawerOpen} aria-controls="mobile-drawer" onClick={() => setDrawerOpen(true)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={closeDrawer} />
    </>
  )
}
