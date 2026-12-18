import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/** A royal-blue curtain that lifts away on every route change, revealing the new page. */
export default function RouteCurtain() {
  const { pathname } = useLocation()
  const panel = useRef(null)
  const first = useRef(true)

  useLayoutEffect(() => {
    if (first.current) { first.current = false; return undefined }
    if (prefersReducedMotion()) return undefined
    const tween = gsap.fromTo(panel.current, { yPercent: 0, autoAlpha: 1 }, { yPercent: -100, duration: 0.85, ease: 'power4.inOut', delay: 0.05, onComplete: () => gsap.set(panel.current, { autoAlpha: 0 }) })
    return () => tween.kill()
  }, [pathname])

  return <div ref={panel} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[200] bg-accent-deep" />
}
