import { useMemo } from 'react'

/**
 * Original line illustrations used as "photography" placeholders.
 * Pure SVG, fill their container, driven by CSS custom properties.
 */

export function EyeArt({ className = '' }) {
  const rays = useMemo(
    () => Array.from({ length: 72 }, (_, i) => {
      const a = (i / 72) * Math.PI * 2
      const inner = 62 + (i % 3) * 6
      const outer = 150 + (i % 4) * 8
      return { x1: 200 + Math.cos(a) * inner, y1: 250 + Math.sin(a) * inner, x2: 200 + Math.cos(a) * outer, y2: 250 + Math.sin(a) * outer }
    }),
    [],
  )
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Line illustration of an iris">
      <rect width="400" height="500" fill="var(--c-paper-2)" />
      <g stroke="var(--c-ink)" strokeWidth="0.6" opacity="0.18">
        {[100, 200, 300, 400].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} />)}
        {[100, 200, 300].map((x) => <line key={x} y1="0" y2="500" x1={x} x2={x} />)}
      </g>
      <g stroke="var(--c-accent)" strokeWidth="0.8" opacity="0.75">
        {rays.map((r, i) => <line key={i} {...r} />)}
      </g>
      <g fill="none" stroke="var(--c-ink)">
        <circle cx="200" cy="250" r="168" strokeWidth="0.8" />
        <circle cx="200" cy="250" r="120" strokeWidth="0.8" opacity="0.6" />
        <circle cx="200" cy="250" r="60" strokeWidth="1.2" />
      </g>
      <circle cx="200" cy="250" r="44" fill="var(--c-ink)" />
      <circle cx="184" cy="234" r="11" fill="var(--c-paper)" opacity="0.9" />
      <circle cx="318" cy="132" r="7" fill="var(--c-clay)" />
    </svg>
  )
}

export function FrameArt({ className = '' }) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Line illustration of eyeglass frames">
      <rect width="400" height="500" fill="var(--c-accent-deep)" />
      <g fill="none" stroke="var(--c-paper)" strokeLinecap="round">
        <rect x="38" y="190" width="140" height="110" rx="46" strokeWidth="3" />
        <rect x="222" y="190" width="140" height="110" rx="46" strokeWidth="3" />
        <path d="M178 226c14-14 30-14 44 0" strokeWidth="3" />
        <path d="M38 222L10 196M362 222l28-26" strokeWidth="3" />
        <path d="M60 255h95M245 255h95" strokeWidth="0.8" opacity="0.4" />
      </g>
      <g stroke="var(--c-paper)" strokeWidth="0.6" opacity="0.2">
        {[80, 160, 240, 320, 400].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} />)}
      </g>
      <circle cx="92" cy="330" r="5" fill="var(--c-clay)" />
      <text x="28" y="446" fill="var(--c-paper)" opacity="0.7" fontFamily="var(--f-sans)" fontSize="12" letterSpacing="3">CUSTOM OPTICS</text>
    </svg>
  )
}

export function LensArt({ className = '' }) {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Line illustration of a contact lens">
      <rect width="400" height="500" fill="var(--c-accent)" />
      <g fill="none" stroke="var(--c-paper)">
        {[40, 80, 120, 160].map((r, i) => <circle key={r} cx="200" cy="250" r={r} strokeWidth={i === 3 ? 2.4 : 0.8} opacity={i === 3 ? 1 : 0.5} />)}
        <path d="M60 250h280M200 110v280" strokeWidth="0.6" opacity="0.4" />
      </g>
      <circle cx="200" cy="250" r="5" fill="var(--c-paper)" />
    </svg>
  )
}

/** Reception / waiting-area line illustration (placeholder for a clinic interior photo). */
export function InteriorArt({ className = '' }) {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Illustration of a bright clinic reception">
      <rect width="600" height="400" fill="#eaf1fb" />
      <rect x="0" y="300" width="600" height="100" fill="#dbe6f5" />
      {[60, 170, 280, 390, 500].map((x) => <rect key={x} x={x} y="40" width="80" height="200" fill="#f8fbff" stroke="#c9d8ee" />)}
      {[150, 300, 450].map((x) => (<g key={x} stroke="#0b4aa2" strokeWidth="1.5"><line x1={x} y1="0" x2={x} y2="60" /><path d={`M${x - 22} 78 Q${x} 56 ${x + 22} 78Z`} fill="#fff" /></g>))}
      <rect x="150" y="240" width="300" height="80" rx="6" fill="#fff" stroke="#c9d8ee" />
      <rect x="150" y="226" width="300" height="16" rx="4" fill="#0b4aa2" />
      <text x="300" y="286" textAnchor="middle" fill="#081e3f" fontFamily="var(--f-sans)" fontSize="18" fontWeight="700" letterSpacing="1">BHARDWAJ EYE CARE</text>
      <rect x="40" y="262" width="70" height="40" rx="10" fill="#0b4aa2" opacity="0.9" />
      <rect x="490" y="262" width="70" height="40" rx="10" fill="#0e56b5" opacity="0.9" />
      <circle cx="75" cy="236" r="16" fill="#8db3e6" /><rect x="73" y="248" width="4" height="16" fill="#8db3e6" />
    </svg>
  )
}

/** Examination room line illustration (chair + phoropter) — placeholder for a diagnostic-room photo. */
export function DiagnosticRoomArt({ className = '' }) {
  return (
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Illustration of an eye examination room">
      <rect width="600" height="440" fill="#f3f7fc" />
      <rect x="0" y="340" width="600" height="100" fill="#e3ebf6" />
      <rect x="420" y="60" width="130" height="150" rx="6" fill="#fff" stroke="#c9d8ee" />
      <path d="M440 110h90M440 140h60M440 170h30" stroke="#0e56b5" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <g fill="none" stroke="#081e3f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M110 330c0-90 10-160 50-190 30-22 60-4 50 30" /><path d="M110 330h130M160 330v40" />
        <path d="M330 320V200h80M330 200c0-50 30-90 90-90h60" /><circle cx="430" cy="240" r="30" stroke="#0e56b5" />
        <rect x="300" y="320" width="150" height="14" rx="4" fill="#fff" />
      </g>
      <circle cx="430" cy="240" r="9" fill="#0e56b5" />
    </svg>
  )
}

export const ART_BY_KEY = { eye: EyeArt, frame: FrameArt, lens: LensArt, interior: InteriorArt, room: DiagnosticRoomArt }
const ART = ART_BY_KEY

/** Parallax-ready frame: inner layer moves, outer clips. */
export function ParallaxFrame({ art = 'eye', strength = 8, className = '', label, ...rest }) {
  const Art = ART[art] ?? EyeArt
  return (
    <div data-parallax={strength} className={`parallax-frame ${className}`} {...rest}>
      <div data-parallax-inner className="parallax-inner">
        <Art className="h-full w-full" />
      </div>
      {label && (
        <span className="eyebrow absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1 text-ink">{label}</span>
      )}
    </div>
  )
}
