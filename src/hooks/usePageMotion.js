import { useRef } from 'react'
import { useGSAP } from '../lib/gsap'
import { MotionPreset } from '../core/registry/MotionPreset'

/**
 * Attach the standard page motion (masked headlines, batch reveals, parallax,
 * magnetic hover) to everything inside the returned ref.
 *
 *   const ref = usePageMotion()
 *   return <div ref={ref}>…</div>
 */
export function usePageMotion(dependencies = []) {
  const ref = useRef(null)
  useGSAP(() => MotionPreset.bindPage(ref.current), { scope: ref, dependencies, revertOnUpdate: true })
  return ref
}
