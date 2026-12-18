/** "The preloader is done" flag + event, so the hero timeline and the lens intro start together. */
export const isAppReady = () => typeof document !== 'undefined' && document.documentElement.dataset.ready === 'true'

export function markAppReady() {
  if (isAppReady()) return
  document.documentElement.dataset.ready = 'true'
  window.dispatchEvent(new Event('app:ready'))
}

/** Run `fn` when the app is ready (immediately if it already is). Returns an unsubscribe fn. */
export function whenAppReady(fn) {
  if (isAppReady()) { fn(); return () => {} }
  window.addEventListener('app:ready', fn, { once: true })
  return () => window.removeEventListener('app:ready', fn)
}
