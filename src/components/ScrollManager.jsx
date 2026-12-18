import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { onReducedMotionChange, refreshScrollTriggers } from '../lib/gsap'
import { scrollToTop, startLenis, stopLenis } from '../lib/lenis'

/**
 * Renders nothing. Owns the scroll infrastructure:
 *  - Lenis (synced to ScrollTrigger via gsap.ticker, lagSmoothing(0))
 *  - scroll-to-top + ScrollTrigger.refresh() on every route change
 *  - refresh after web fonts load (layout shifts move trigger positions)
 */
export default function ScrollManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    startLenis()
    const off = onReducedMotionChange((reduced) => (reduced ? stopLenis() : startLenis()))
    document.fonts?.ready.then(refreshScrollTriggers)
    return () => { off(); stopLenis() }
  }, [])

  useEffect(() => {
    scrollToTop()
    refreshScrollTriggers()
  }, [pathname])

  return null
}
