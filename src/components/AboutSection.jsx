import { Link } from 'react-router-dom'
import { useClinicInfo } from '../hooks/useClinicData'
import MaskedText from './ui/MaskedText'
import FocusImage from './FocusImage'
import Avatar from './ui/Avatar'
import Icon from './ui/Icon'

/** Split section: diagnostic-room photo (parallax) on the left; mission copy + checklist on the right. */
export default function AboutSection({ headingAs: Tag = 'h2', showLink = true }) {
  const { about, ratingAvatars, info } = useClinicInfo()
  return (
    <section className="wrap py-20 md:py-28" aria-labelledby="about-title">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-6" data-reveal>
          <FocusImage mediaKey="about-diagnostic-room" mode="reveal" sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] rounded-2xl border border-line shadow-[0_24px_48px_-28px_rgba(8,30,63,0.35)]" />
          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-xl border border-line bg-white py-2.5 pl-3 pr-4 shadow-lg md:right-8">
            <span className="flex -space-x-2.5">{ratingAvatars.map((k) => <Avatar key={k} mediaKey={k} size={32} />)}</span>
            <span className="text-xs font-semibold leading-tight text-ink">Caring for families in<br /><span className="text-accent">Jaipur &amp; Chomu</span></span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="eyebrow mb-3" data-reveal>{about.eyebrow}</p>
          <Tag id="about-title" className="display-lg" data-mask><MaskedText text={about.title} /></Tag>
          <span className="title-bar" data-divider="h" aria-hidden="true" />
          <p className="mt-6 max-w-xl text-ink-soft" data-reveal>{about.body.replace('Bhardwaj Eye Care', info.name)}</p>
          <ul className="mt-6 space-y-3">
            {about.points.map((p) => (
              <li key={p} data-reveal className="flex items-center gap-3 text-[0.95rem]">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-white"><Icon name="check" size={12} strokeWidth={2.6} /></span>{p}
              </li>
            ))}
          </ul>
          {showLink && (
            <div className="mt-8" data-reveal>
              <Link to="/about" className="btn btn-primary" data-magnetic>Learn More About Us <Icon name="arrow" size={16} /></Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
