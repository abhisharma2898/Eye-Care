import { useEffect, useMemo, useRef, useState } from 'react'
import { detectGpuTier } from '../lib/webgl'

/** 'none' | 'low' | 'full' — see lib/webgl.js. */
export function useGpuTier() {
  return useMemo(() => detectGpuTier(), [])
}

/** True once the browser is idle (or after `timeout` ms) — keeps 3D off the critical path. */
export function useIdleMount(timeout = 1200) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const ric = window.requestIdleCallback
    const id = ric ? ric(() => setReady(true), { timeout }) : setTimeout(() => setReady(true), 300)
    return () => (ric ? window.cancelIdleCallback(id) : clearTimeout(id))
  }, [timeout])
  return ready
}

/**
 * Tracks whether an element is near the viewport.
 * `once` latches true on first sighting (used to defer mounting); otherwise it follows visibility
 * (used to pause rendering offscreen).
 */
export function useInView({ rootMargin = '0px', once = false } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(([entry]) => {
      setInView((prev) => (once ? prev || entry.isIntersecting : entry.isIntersecting))
    }, { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin, once])
  return [ref, inView]
}
