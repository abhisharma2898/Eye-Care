/**
 * Settings for the "focus lens" scenes. One place decides quality (blur taps, DPR), the lens
 * geometry and the motion timings — components never hardcode them.
 *
 * Concept: the photograph is the world as an uncorrected eye sees it (soft, hazy). A precision lens
 * brings it into focus — following the cursor on desktop, drifting on touch, growing with scroll.
 */
export class SceneConfig {
  /**
   * @param {{ tier?: 'low'|'full', mode?: 'hero'|'reveal' }} o
   *  mode "hero"   → lens + blurred world (cursor / drift / scroll-grow)
   *  mode "reveal" → no lens; the photo pulls into focus as it scrolls into view
   */
  constructor({ tier = 'full', mode = 'hero' } = {}) {
    const full = tier === 'full'
    this.tier = tier
    this.mode = mode
    this.dpr = full ? [1, 1.5] : [1, 1.25]
    this.taps = full ? 18 : 10 // blur kernel samples (cost knob)
    this.antialias = false // full-screen quad: nothing to anti-alias

    this.lens = { radius: 0.27, magnify: 1.22, aberration: 0.0065, growTo: 1.5 }
    this.blur = { rest: 0.011, intro: 0.05, max: 0.055 } // in uv units
    this.frost = 0.55 // how much the unfocused world is washed toward ice-blue/white
    this.follow = 4.2 // pointer damping (higher = snappier)
    this.pointerFollow = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  }

  static create(options) {
    return new SceneConfig(options)
  }

  get glParams() {
    return { antialias: this.antialias, alpha: false, powerPreference: this.tier === 'full' ? 'high-performance' : 'default' }
  }
}
