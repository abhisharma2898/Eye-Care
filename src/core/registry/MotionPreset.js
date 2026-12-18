import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

const HOVER_CAPABLE = '(hover: hover) and (pointer: fine)'

/**
 * Encapsulated GSAP presets. Every method:
 *  - is a no-op under `prefers-reduced-motion: reduce` (content stays visible),
 *  - is meant to be called inside `useGSAP(() => …, { scope })` so StrictMode /
 *    unmount cleanup reverts every tween and ScrollTrigger it creates,
 *  - touches only transform / opacity (GPU-friendly).
 *
 * Markup contract (data attributes):
 *   [data-hero-mask] [data-hero-fade] [data-hero-frame]   heroEntrance
 *   [data-mask] > .mask-inner                             maskedHeadline
 *   [data-reveal]                                         batchReveal
 *   [data-parallax] > [data-parallax-inner]               parallax
 *   [data-magnetic]                                       magnetic
 */
export class MotionPreset {
  static get reduced() {
    return prefersReducedMotion()
  }

  /** Above-the-fold timeline, plays once on mount. The <h1> itself is never hidden. */
  static heroEntrance(root) {
    if (!root || MotionPreset.reduced) return null
    const q = gsap.utils.selector(root)
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from(q('[data-hero-mask]'), { yPercent: 115, duration: 1.15, stagger: 0.07 })
      .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 22, duration: 0.9, stagger: 0.09 }, '-=0.7')
      .from(
        q('[data-hero-frame]'),
        { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.3, ease: 'power4.inOut' },
        0.1,
      )
    return tl
  }

  /** Words slide up out of their masks when the heading scrolls into view. */
  static maskedHeadline(scope, selector = '[data-mask]') {
    if (!scope || MotionPreset.reduced) return
    gsap.utils.toArray(selector, scope).forEach((heading) => {
      const inners = heading.querySelectorAll('.mask-inner')
      if (!inners.length) return
      // fromTo (not from): safe even if a heading is bound twice.
      gsap.fromTo(
        inners,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.05,
          scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
        },
      )
    })
  }

  /** Cards / sections fade-and-rise in batches, once. */
  static batchReveal(scope, selector = '[data-reveal]') {
    if (!scope || MotionPreset.reduced) return
    const items = gsap.utils.toArray(selector, scope)
    if (!items.length) return
    gsap.set(items, { autoAlpha: 0, y: 36 })
    ScrollTrigger.batch(items, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true }),
    })
  }

  /** Subtle scrubbed parallax on the inner layer of a frame. */
  static parallax(scope, selector = '[data-parallax]') {
    if (!scope || MotionPreset.reduced) return
    gsap.utils.toArray(selector, scope).forEach((frame) => {
      const inner = frame.querySelector('[data-parallax-inner]')
      if (!inner) return
      const strength = Number(frame.dataset.parallax) || 8
      gsap.fromTo(
        inner,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: 'none',
          force3D: true,
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  }

  /** Magnetic pull toward the cursor. Returns a cleanup function. */
  static magnetic(scope, selector = '[data-magnetic]', strength = 0.28) {
    if (!scope || MotionPreset.reduced || !window.matchMedia(HOVER_CAPABLE).matches) return () => {}
    const cleanups = gsap.utils.toArray(selector, scope).map((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * strength)
        yTo((e.clientY - (r.top + r.height / 2)) * strength)
      }
      const leave = () => { xTo(0); yTo(0) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    })
    return () => cleanups.forEach((fn) => fn())
  }

  /**
   * Pins `root` and scrubs through `[data-journey-panel]` children, reporting the
   * active step (and continuous progress). Only active on wide screens without reduced motion — otherwise the
   * panels simply stack (see .journey-stage in index.css).
   */
  static pinnedSteps(root, { onStep, onProgress } = {}) {
    if (!root) return null
    const mm = gsap.matchMedia(root)
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray('[data-journey-panel]', root)
      const bar = root.querySelector('[data-journey-bar]')
      const n = panels.length
      if (n < 2) return undefined

      root.classList.add('journey-pinned')
      gsap.set(panels.slice(1), { autoAlpha: 0, y: 48 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * (n - 1) * 0.85)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            onProgress?.(self.progress) // continuous 0..1 (drives the 3D scene — mutate a ref, never setState)
            onStep?.(Math.min(n - 1, Math.round(self.progress * (n - 1))))
          },
        },
      })
      if (bar) tl.fromTo(bar, { scaleY: 0 }, { scaleY: 1, duration: n - 1 }, 0)
      for (let i = 1; i < n; i += 1) {
        tl.to(panels[i - 1], { autoAlpha: 0, y: -48, duration: 0.4 }, i - 0.55)
        tl.to(panels[i], { autoAlpha: 1, y: 0, duration: 0.4 }, i - 0.45)
      }

      return () => {
        root.classList.remove('journey-pinned')
        onStep?.(0)
        onProgress?.(0)
      }
    })
    return mm
  }

  /** Hairline dividers draw themselves in (scaleY/scaleX from 0) as they enter. */
  static dividers(scope, selector = '[data-divider]') {
    if (!scope || MotionPreset.reduced) return
    gsap.utils.toArray(selector, scope).forEach((el) => {
      const vertical = el.dataset.divider === 'v'
      gsap.fromTo(el, vertical ? { scaleY: 0 } : { scaleX: 0 }, {
        scaleY: 1, scaleX: 1, duration: 1.1, ease: 'power3.out', transformOrigin: vertical ? 'top' : 'left',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    })
  }

  /** Gentle 3D tilt toward the cursor on cards (desktop, hover-capable only). Returns cleanup. */
  static tilt(scope, selector = '[data-tilt]', max = 5) {
    if (!scope || MotionPreset.reduced || !window.matchMedia(HOVER_CAPABLE).matches) return () => {}
    const cleanups = gsap.utils.toArray(selector, scope).map((el) => {
      gsap.set(el, { transformPerspective: 900 })
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' })
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' })
      const lift = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        ry(((e.clientX - r.left) / r.width - 0.5) * 2 * max)
        rx(-((e.clientY - r.top) / r.height - 0.5) * 2 * max)
        lift(-6)
      }
      const leave = () => { rx(0); ry(0); lift(0) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
    })
    return () => cleanups.forEach((fn) => fn())
  }

  /** A soft light sheen sweeping across a banner as it scrolls through the viewport. */
  static sheen(scope, selector = '[data-sheen]') {
    if (!scope || MotionPreset.reduced) return
    gsap.utils.toArray(selector, scope).forEach((el) => {
      const host = el.parentElement
      gsap.fromTo(el, { xPercent: -120 }, {
        xPercent: 340, ease: 'none', force3D: true,
        scrollTrigger: { trigger: host, start: 'top 85%', end: 'bottom 15%', scrub: 0.8 },
      })
    })
  }

  /** Reports 0..1 progress while `trigger` travels through the viewport (for 3D scroll sync). Mutate a ref in `onProgress`. */
  static scrollProgress(trigger, onProgress) {
    if (!trigger || MotionPreset.reduced) return null
    return ScrollTrigger.create({ trigger, start: 'top 85%', end: 'bottom 15%', onUpdate: (self) => onProgress(self.progress) })
  }

  /** Slide a carousel track to `xPercent` (instant under reduced motion). */
  static slideTo(track, xPercent) {
    if (!track) return
    if (MotionPreset.reduced) gsap.set(track, { xPercent })
    else gsap.to(track, { xPercent, duration: 0.8, ease: 'power3.inOut', overwrite: true })
  }

  /** Frosted-glass header: toggles `.nav-frosted` once the page scrolls (no React state). */
  static frostedHeader(header) {
    if (!header) return null
    // A plain scroll-position check (not toggleClass): it must stay on at the very bottom of the page too.
    const set = () => header.classList.toggle('nav-frosted', window.scrollY > 12)
    set()
    return ScrollTrigger.create({ start: 0, end: 'max', onUpdate: set, onRefresh: set, onToggle: set })
  }

  /** Dialog entrance. */
  static modalIn(scrim, panel) {
    if (MotionPreset.reduced) return null
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from(scrim, { autoAlpha: 0, duration: 0.3 })
      .from(panel, { autoAlpha: 0, y: 28, scale: 0.98, duration: 0.5 }, 0.05)
    return tl
  }

  /**
   * One-call wiring for a page/section root. Returns a cleanup for useGSAP
   * (so magnetic listeners are removed on unmount).
   */
  static bindPage(scope) {
    MotionPreset.maskedHeadline(scope)
    MotionPreset.batchReveal(scope)
    MotionPreset.parallax(scope)
    MotionPreset.dividers(scope)
    MotionPreset.sheen(scope)
    const offTilt = MotionPreset.tilt(scope)
    const offMagnet = MotionPreset.magnetic(scope)
    return () => { offTilt(); offMagnet() }
  }
}
