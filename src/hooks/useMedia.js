import { useMemo } from 'react'
import { mediaRegistry } from '../core/registry/MediaRegistry'

/** MediaAsset for a key in data/mediaConfig.js (or null). */
export function useMedia(key) {
  return useMemo(() => (key ? mediaRegistry.getByKey(key) : null), [key])
}
