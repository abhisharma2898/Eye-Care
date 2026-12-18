import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { whenAppReady } from '../lib/appReady'
import { isFocusEligible } from '../lib/webgl'
import { useGpuTier, useIdleMount, useInView } from '../hooks/useSceneGate'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMedia } from '../hooks/useMedia'
import Photo from './ui/Photo'

// three / r3f live in their own chunk, fetched only when the shader scene is actually used.
const FocusLensScene = lazy(() => import('./three/FocusLensScene'))

/**
 * A photograph that "comes into focus".
 *  mode "hero"   – blurred world + a lens (cursor on desktop, drifting on touch) that sharpens it;
 *                  the focus pull plays after the preloader and scrolling grows the lens until the frame is clear.
 *  mode "reveal" – no lens; the photo pulls into focus as it scrolls into view.
 * Phones get the same scene at lower quality. Reduced motion / no WebGL / data-saver / load failure → the plain sharp <Photo>.
 */
export default function FocusImage({ mediaKey, mode = 'hero', className = '', sizes, priority = false }) {
  const root = useRef(null)
  const inputs = useRef({ intro: 0, scroll: 0 })
  const asset = useMedia(mediaKey)
  const tier = useGpuTier()
  const reduced = useReducedMotion()
  const idle = useIdleMount(600)
  const [gate, near] = useInView({ rootMargin: '500px', once: true })
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  const onFail = useCallback(() => { setFailed(true); setReady(false) }, [])

  const live = isFocusEligible({ tier, reducedMotion: reduced }) && idle && (mode === 'hero' || near) && !failed

  useGSAP(() => {
    if (!live || !ready) return undefined
    const o = inputs.current
    if (mode === 'hero') {
      const off = whenAppReady(() => gsap.to(o, { intro: 1, duration: 2.6, ease: 'power3.out' }))
      ScrollTrigger.create({ trigger: root.current, start: 'top 12%', end: 'bottom 28%', scrub: true, onUpdate: (s) => { o.scroll = s.progress } })
      return off
    }
    ScrollTrigger.create({ trigger: root.current, start: 'top 90%', end: 'top 35%', scrub: 0.5, onUpdate: (s) => { o.intro = s.progress } })
    return undefined
  }, { scope: root, dependencies: [live, ready, mode], revertOnUpdate: true })

  // hero: hide the sharp photo as soon as the scene is going to run (no sharp→blurred flash); reveal: swap when ready.
  const hideBase = mode === 'hero' ? live : live && ready

  return (
    <div ref={(el) => { root.current = el; gate.current = el }} role="img" aria-label={asset?.alt} className={`relative overflow-hidden bg-paper-2 ${className}`}>
      <Photo mediaKey={mediaKey} priority={priority} sizes={sizes} className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${hideBase ? 'opacity-0' : ''}`} />
      {live && (
        <Suspense fallback={null}>
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            <FocusLensScene tier={tier} mode={mode} mediaKey={mediaKey} inputs={inputs.current} onReady={onReady} onFail={onFail} />
          </div>
        </Suspense>
      )}
    </div>
  )
}
