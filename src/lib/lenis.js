import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

let instance = null
let tick = null

/** Start smooth scrolling, driven by gsap.ticker and synced to ScrollTrigger. */
export function startLenis() {
  if (instance || prefersReducedMotion()) return instance

  instance = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: false })
  instance.on('scroll', ScrollTrigger.update)

  tick = (time) => instance?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return instance
}

export function stopLenis() {
  if (tick) gsap.ticker.remove(tick)
  instance?.destroy()
  instance = null
  tick = null
}

export const getLenis = () => instance

/** Lock / unlock page scroll (modal, drawer) in a Lenis-aware way. */
export function setScrollLocked(locked) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  if (locked) instance?.stop()
  else instance?.start()
}

export function scrollToTop() {
  if (instance) instance.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
