import { Link } from 'react-router-dom'
import Icon from './ui/Icon'
import Photo from './ui/Photo'
import { useMedia } from '../hooks/useMedia'

/** Photo header + icon ring + copy. Takes a ClinicService; tilts toward the cursor (MotionPreset.tilt). */
export default function ServiceCard({ service }) {
  const hasPhoto = Boolean(useMedia(service.mediaKey))
  return (
    <Link to={service.getRoute()} data-reveal data-tilt className="tilt-card card-line group flex h-full flex-col overflow-hidden text-center">
      {hasPhoto ? (
        <Photo mediaKey={service.mediaKey} sizes="(min-width: 1280px) 16vw, (min-width: 768px) 30vw, 46vw" className="aspect-[4/3] w-full" />
      ) : (
        <div className="grid aspect-[4/3] w-full place-items-center bg-paper-2 text-accent"><Icon name={service.iconKey} size={44} strokeWidth={1.2} /></div>
      )}
      <div className="relative flex flex-1 flex-col items-center px-4 pb-6">
        <span className="icon-ring -mt-6 mb-3 h-12 w-12 border-4 border-white bg-white shadow-md"><Icon name={service.iconKey} size={22} /></span>
        <h3 className="text-[0.95rem] font-bold leading-snug tracking-tight">{service.title}</h3>
        <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">{service.shortSummary}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Learn more <Icon name="arrow" size={14} />
        </span>
      </div>
    </Link>
  )
}
