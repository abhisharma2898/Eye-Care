import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { SceneConfig } from '../../core/three/SceneConfig'
import { FocusLensMaterial } from '../../core/three/FocusLensMaterial'
import { FocusLensController } from '../../core/three/FocusLensController'
import { useMedia } from '../../hooks/useMedia'
import { useInView } from '../../hooks/useSceneGate'

function Stage({ config, asset, inputs, onReady, onFail }) {
  const mesh = useRef(null)
  const controller = useRef(null)
  const { gl, invalidate } = useThree()

  // Build / tear down (StrictMode-safe: the simulated unmount disposes the material, texture and listeners).
  useEffect(() => {
    let cancelled = false
    const material = new FocusLensMaterial({ taps: config.taps, focal: asset.focal.split(' ').map((v) => parseFloat(v) / 100) })
    const ctrl = new FocusLensController({ material, config, inputs })
    mesh.current.material = material
    controller.current = ctrl

    const loader = new THREE.TextureLoader()
    loader.setCrossOrigin('anonymous')
    loader.load(
      asset.getUrl(1600),
      (tex) => { if (cancelled) { tex.dispose(); return } material.setTexture(tex); onReady?.(); invalidate() },
      undefined,
      () => { if (!cancelled) onFail?.() },
    )

    const el = gl.domElement
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
      ctrl.setPointer(inside ? (e.clientX - r.left) / r.width : null, 1 - (e.clientY - r.top) / r.height)
    }
    if (config.mode === 'hero' && config.pointerFollow) window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelled = true
      window.removeEventListener('pointermove', onMove)
      ctrl.dispose()
      controller.current = null
    }
  }, [config, asset, inputs, gl, invalidate, onReady, onFail])

  // Per frame: forward size + let the controller mutate uniforms. No React state.
  useFrame((state, delta) => {
    const c = controller.current
    if (!c?.material) return
    c.material.setSize(state.size.width, state.size.height)
    c.update(delta, state.clock.elapsedTime)
  })

  return (
    <mesh ref={mesh} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  )
}

/** Full-bleed canvas that fills its parent. Paused while offscreen; context loss → onFail (DOM photo returns). */
export default function FocusLensScene({ tier, mode, mediaKey, inputs, onReady, onFail }) {
  const asset = useMedia(mediaKey)
  const config = useMemo(() => SceneConfig.create({ tier, mode }), [tier, mode])
  const [ref, inView] = useInView({ rootMargin: '150px' })
  if (!asset) return null
  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={config.dpr} frameloop={inView ? 'always' : 'never'} gl={config.glParams} camera={{ position: [0, 0, 1] }}
        onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onFail?.() })}
      >
        <Stage config={config} asset={asset} inputs={inputs} onReady={onReady} onFail={onFail} />
      </Canvas>
    </div>
  )
}
