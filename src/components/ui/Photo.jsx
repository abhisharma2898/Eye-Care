import { useState } from 'react'
import { useMedia } from '../../hooks/useMedia'
import { mediaRepository } from '../../core/repositories/MediaRepository'
import { ART_BY_KEY } from './Art'

/**
 * object-cover photograph with graceful degradation:
 *  - ice-blue placeholder until the image decodes (then a soft fade-in)
 *  - on error (or a recent failure remembered in localStorage) → matching line illustration
 *  - `parallax` makes the frame a GSAP parallax target (MotionPreset.parallax) — the image is oversized and drifts inside it
 */
export default function Photo({ mediaKey, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', priority = false, parallax = 0, round = false }) {
  const asset = useMedia(mediaKey)
  const [failed, setFailed] = useState(() => (asset ? mediaRepository.isRecentlyFailed(asset.key) : true))
  const [loaded, setLoaded] = useState(false)

  const Fallback = asset ? ART_BY_KEY[asset.fallbackArt] ?? ART_BY_KEY.eye : null
  const body = failed || !asset ? (
    Fallback && <Fallback className="h-full w-full" />
  ) : (
    <img
      ref={(img) => { if (img?.complete && img.naturalWidth > 0) setLoaded(true) }} // cached / already-decoded images never fire onLoad
      src={asset.getUrl(800)} srcSet={asset.getSrcSet()} sizes={sizes} alt={asset.alt}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" referrerPolicy="no-referrer"
      onLoad={() => { setLoaded(true); mediaRepository.markRecovered(asset.key) }}
      onError={() => { mediaRepository.markFailed(asset.key); setFailed(true) }}
      className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      style={{ objectPosition: asset.focal }}
    />
  )

  const shape = round ? 'rounded-full' : ''
  if (parallax) {
    return (
      <div data-parallax={parallax} className={`parallax-frame bg-paper-2 ${shape} ${className}`}>
        <div data-parallax-inner className="parallax-inner">{body}</div>
      </div>
    )
  }
  return <div className={`relative overflow-hidden bg-paper-2 ${shape} ${className}`}>{body}</div>
}
