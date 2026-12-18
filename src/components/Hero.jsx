import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '../lib/gsap'
import { MotionPreset } from '../core/registry/MotionPreset'
import { useClinicInfo } from '../hooks/useClinicData'
import { useAppointmentModal } from '../hooks/useAppointmentModal'
import MaskedText from './ui/MaskedText'
import Photo from './ui/Photo'
import FocusImage from './FocusImage'
import { whenAppReady } from '../lib/appReady'
import Avatar from './ui/Avatar'
import Icon from './ui/Icon'

export default function Hero() {
  const root = useRef(null)
  const { info, rating, ratingAvatars } = useClinicInfo()
  const { openAppointment } = useAppointmentModal()

  // Mount timeline: masked headline lines → subcopy → buttons → rating badge → photo frame settles.
  // Parallax / magnetic / tilt come from the page-level usePageMotion binding. The <h1> is never hidden.
  useGSAP(() => {
    const tl = MotionPreset.heroEntrance(root.current)
    if (!tl) return undefined
    tl.pause(0) // holds behind the preloader, then plays together with the lens focus-pull
    return whenAppReady(() => tl.play())
  }, { scope: root })

  return (
    <section ref={root} className="hero-surface relative pb-32 pt-8 md:pb-40 md:pt-14" aria-labelledby="hero-title">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-6">
          <h1 id="hero-title" className="display-xl">
            <span className="block"><MaskedText text="Your Vision." hero /></span>
            <span className="block"><MaskedText text="Our Priority." emphasis={['Our', 'Priority']} hero /></span>
          </h1>
          <p className="mt-11 max-w-md text-lg text-ink-soft" data-hero-fade>
            Compassionate eye care with careful diagnosis for a lifetime of healthy vision — at our {info.shortName} branches in Jaipur and Chomu.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3" data-hero-fade>
            <button type="button" className="btn btn-primary" data-magnetic onClick={() => openAppointment()}>
              <Icon name="calendar" size={18} /> Book an Appointment
            </button>
            <Link to="/services" className="btn btn-ghost" data-magnetic>Our Services <Icon name="arrow" size={16} /></Link>
          </div>

          {/* Rating badge — placeholder until a verified rating is supplied (data/clinic.js) */}
          <div className="mt-9 flex items-center gap-4" data-hero-fade>
            <div className="flex -space-x-3">
              {ratingAvatars.map((k, i) => <span key={k} className="relative" style={{ zIndex: 3 - i }}><Avatar mediaKey={k} size={44} /></span>)}
            </div>
            <div>
              <p className="flex gap-0.5 text-[#f5a524]" role="img" aria-label={`${rating.stars} out of 5 stars`}>
                {Array.from({ length: rating.stars }, (_, i) => <Icon key={i} name="star" size={16} fill="currentColor" strokeWidth={0} />)}
              </p>
              <p className="text-sm text-ink-soft">{rating.label}</p>
            </div>
          </div>
        </div>

        <div className="relative z-[1] lg:col-span-6">
          <div data-hero-frame className="relative">
            <FocusImage mediaKey="hero-consultation" mode="hero" priority sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[6/5] rounded-[22px] border border-line shadow-[0_30px_60px_-34px_rgba(11,74,162,0.55)]" />
            <div data-hero-fade className="absolute -bottom-8 -left-5 hidden w-40 sm:block md:-left-10 md:w-48">
              <Photo mediaKey="hero-eyewear" sizes="200px" className="aspect-square rounded-2xl border-4 border-white shadow-[0_20px_40px_-20px_rgba(8,30,63,0.5)]" />
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
