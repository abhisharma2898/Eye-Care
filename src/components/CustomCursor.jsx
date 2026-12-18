import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

/** Trailing ring that swells over links/buttons. Desktop fine-pointer only; the native cursor stays visible. */
export default function CustomCursor() {
  const ring = useRef(null)

  useGSAP(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    const el = ring.current
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 })
    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })
    let shown = false
    const move = (e) => {
      if (!shown) { shown = true; gsap.to(el, { autoAlpha: 1, duration: 0.3 }) }
      x(e.clientX); y(e.clientY)
    }
    const over = (e) => {
      const hot = e.target.closest?.('a, button, [role="tab"], [data-cursor]')
      gsap.to(el, { scale: hot ? 1.9 : 1, backgroundColor: hot ? 'rgba(14,86,181,0.12)' : 'rgba(14,86,181,0)', duration: 0.35, ease: 'power3.out', overwrite: 'auto' })
    }
    const leave = () => { shown = false; gsap.to(el, { autoAlpha: 0, duration: 0.2 }) }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, { scope: ring })

  return <div ref={ring} aria-hidden="true" className="pointer-events-none invisible fixed left-0 top-0 z-[250] h-9 w-9 rounded-full border border-accent" />
}
