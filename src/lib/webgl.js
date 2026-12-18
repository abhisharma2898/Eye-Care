/**
 * Cheap, dependency-free GPU capability check. Deliberately does NOT import three,
 * so devices that fail it never download the 3D chunk.
 *
 *  'none' – no WebGL, data-saver on, or very low-end hardware  → static editorial frame
 *  'low'  – phones / touch devices / modest CPUs               → lighter materials, no antialias
 *  'full' – capable desktop                                    → transmission glass, antialias
 */
let cached = null

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext() // don't leak the probe context
    return true
  } catch {
    return false
  }
}

export function detectGpuTier() {
  if (cached) return cached
  if (typeof window === 'undefined' || !hasWebGL()) return (cached = 'none')

  const nav = navigator
  const memory = nav.deviceMemory // Chromium only
  const cores = nav.hardwareConcurrency || 4
  if (nav.connection?.saveData || (memory && memory <= 2) || cores <= 2) return (cached = 'none')

  const coarse = window.matchMedia('(pointer: coarse)').matches
  const narrow = window.innerWidth < 768
  return (cached = coarse || narrow || cores <= 4 || (memory && memory <= 4) ? 'low' : 'full')
}

/** WebGL ambient layer runs only on capable desktops with motion allowed; otherwise the static CSS layer is used. */
export function isAmbientEligible({ tier, reducedMotion }) {
  return tier === 'full' && !reducedMotion
}

/** The focus-lens shader is cheap enough for every tier except 'none'; reduced motion gets the sharp photo only. */
export function isFocusEligible({ tier, reducedMotion }) {
  return tier !== 'none' && !reducedMotion
}
