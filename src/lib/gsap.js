import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// One registration point for the whole app.
gsap.registerPlugin(ScrollTrigger, useGSAP)

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

/** Live check — call at animation-setup time, not at import time. */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCED_QUERY).matches

/** Subscribe to reduced-motion preference changes. Returns an unsubscribe fn. */
export function onReducedMotionChange(handler) {
  const mq = window.matchMedia(REDUCED_QUERY)
  const listener = (e) => handler(e.matches)
  mq.addEventListener('change', listener)
  return () => mq.removeEventListener('change', listener)
}

/** Refresh ScrollTrigger after the DOM + layout settle (route change, fonts…). */
export function refreshScrollTriggers() {
  requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()))
}

export { gsap, ScrollTrigger, useGSAP }
