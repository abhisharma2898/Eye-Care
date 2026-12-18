import Photo from './Photo'

/** Round portrait from mediaConfig (falls back to an illustration). */
export default function Avatar({ mediaKey, size = 44, className = '' }) {
  return (
    <span className={`inline-block shrink-0 overflow-hidden rounded-full border-2 border-white shadow-sm ${className}`} style={{ width: size, height: size }}>
      <Photo mediaKey={mediaKey} sizes={`${size * 2}px`} className="h-full w-full" />
    </span>
  )
}
