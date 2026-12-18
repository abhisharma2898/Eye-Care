import { MathUtils } from 'three'

const { damp, lerp, smoothstep } = MathUtils
const easeOutBack = (x) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2 }

/**
 * Drives the focus-lens shader. Inputs are plain numbers written elsewhere (GSAP / ScrollTrigger / DOM):
 *   inputs.intro  0..1  – focus pull on load (hero) or on scroll-in (reveal)
 *   inputs.scroll 0..1  – hero scrolled out: the lens grows until the whole frame is sharp
 * Per frame it only mutates uniforms — no React state.
 */
export class FocusLensController {
  constructor({ material, config, inputs }) {
    this.material = material
    this.config = config
    this.inputs = inputs
    this.pointer = { x: 0.5, y: 0.5, active: false } // target, uv space (y up)
    this.lens = { x: 0.5, y: 0.5 }
    material.uniforms.uMagnify.value = config.lens.magnify
    material.uniforms.uAberr.value = config.lens.aberration
    material.uniforms.uFrost.value = config.frost
  }

  /** Normalised pointer within the canvas (0..1, y up); null when the pointer is outside it. */
  setPointer(x, y) {
    if (x == null) { this.pointer.active = false; return }
    this.pointer.x = x
    this.pointer.y = y
    this.pointer.active = true
  }

  update(delta, elapsed) {
    const { config, material, inputs } = this
    const u = material.uniforms
    const dt = Math.min(delta, 0.1)
    const { intro, scroll } = inputs

    if (config.mode === 'reveal') {
      u.uRadius.value = 0
      u.uBlur.value = lerp(config.blur.max, 0, smoothstep(intro, 0, 1))
      return
    }

    // target: cursor on desktop, otherwise a slow wandering path (like a lens being held up)
    const driftX = 0.5 + 0.2 * Math.sin(elapsed * 0.45) + 0.06 * Math.sin(elapsed * 1.1)
    const driftY = 0.52 + 0.14 * Math.sin(elapsed * 0.63 + 1.2)
    const follow = config.pointerFollow && this.pointer.active
    const tx = follow ? this.pointer.x : driftX
    const ty = follow ? this.pointer.y : driftY
    this.lens.x = damp(this.lens.x, tx, config.follow, dt)
    this.lens.y = damp(this.lens.y, ty, config.follow, dt)
    // as the lens grows with scroll it settles to the centre so the whole frame ends up clear
    const g = smoothstep(scroll, 0.0, 1.0)
    u.uLens.value.set(lerp(this.lens.x, 0.5, g), lerp(this.lens.y, 0.5, g))

    const base = config.lens.radius * easeOutBack(MathUtils.clamp(intro, 0, 1)) // lens "opens" after the focus pull starts
    u.uRadius.value = lerp(Math.max(base, 0), config.lens.growTo, g)

    // blur: heavy on arrival → resting haze → clears completely as the lens takes over
    const settle = lerp(config.blur.intro, config.blur.rest, smoothstep(intro, 0, 1))
    u.uBlur.value = settle * (1 - g)
  }

  dispose() {
    this.material.dispose()
    this.material = null
  }
}
