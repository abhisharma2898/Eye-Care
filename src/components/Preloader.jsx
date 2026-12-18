import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { markAppReady } from '../lib/appReady'
import { setScrollLocked } from '../lib/lenis'
import { prefersReducedMotion } from '../lib/gsap'

const SEEN = 'bhardwaj-preloader-seen'

/**
 * First-visit-per-session intro: a viewfinder ring closes while the wordmark pulls into focus,
 * then the panel wipes away and the hero (headline timeline + lens focus-pull) begins.
 * Skipped for reduced motion and repeat visits; always marks the app ready.
 */
export default function Preloader() {
  const [show] = useState(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return false
    try { return !sessionStorage.getItem(SEEN) } catch { return true }
  })
  const [done, setDone] = useState(!show)
  const root = useRef(null)
  const count = useRef(null)

  useGSAP(() => {
    if (!show) { markAppReady(); return undefined }
    setScrollLocked(true)
    const n = { v: 0 }
    const ring = root.current.querySelector('[data-ring]')
    const len = ring.getTotalLength()
    gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len })
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo('[data-word]', { filter: 'blur(18px)', opacity: 0, y: 12 }, { filter: 'blur(0px)', opacity: 1, y: 0, duration: 1.3 }, 0.1)
      .to(ring, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0)
      .to(n, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => { if (count.current) count.current.textContent = String(Math.round(n.v)).padStart(3, '0') } }, 0)
      .to('[data-pre-content]', { opacity: 0, y: -16, duration: 0.45, ease: 'power2.in' }, 1.75)
      .to(root.current, { yPercent: -100, duration: 0.95, ease: 'power4.inOut', onStart: () => setTimeout(markAppReady, 420) }, 2.0)
      .add(() => { try { sessionStorage.setItem(SEEN, '1') } catch { /* ignore */ } setScrollLocked(false); setDone(true) })
    return () => { tl.kill(); setScrollLocked(false); markAppReady() }
  }, { scope: root })

  if (done) return null
  return (
    <div ref={root} className="fixed inset-0 z-[300] grid place-items-center bg-ink text-white" role="status" aria-label="Loading">
      <div data-pre-content className="flex flex-col items-center">
        <svg width="132" height="132" viewBox="0 0 132 132" fill="none" aria-hidden="true">
          <circle cx="66" cy="66" r="60" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <circle data-ring cx="66" cy="66" r="60" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" transform="rotate(-90 66 66)" />
          <path d="M66 14v12M66 106v12M14 66h12M106 66h12" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <p data-word className="mt-8 text-[1.6rem] font-extrabold tracking-tight">Bhardwaj <span className="font-medium text-white/70">Eye Care</span></p>
        <p className="tnum mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/55">Bringing things into focus · <span ref={count}>000</span></p>
      </div>
    </div>
  )
}
