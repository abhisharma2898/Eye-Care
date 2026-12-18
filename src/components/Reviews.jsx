import { useRef, useState } from 'react'
import { useGSAP } from '../lib/gsap'
import { MotionPreset } from '../core/registry/MotionPreset'
import { useClinicInfo } from '../hooks/useClinicData'
import { useMediaQuery } from '../hooks/useReducedMotion'
import SectionHeading from './ui/SectionHeading'
import Icon from './ui/Icon'
import Avatar from './ui/Avatar'

function Stars({ n }) {
  return (
    <span className="flex gap-0.5 text-[#f5a524]" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => <Icon key={i} name="star" size={15} fill="currentColor" strokeWidth={0} />)}
    </span>
  )
}

function ReviewCard({ r }) {
  return (
    <figure className="card-line flex h-full flex-col p-7">
      <span className="font-extrabold leading-none text-accent" style={{ fontSize: '2.4rem' }} aria-hidden="true">“</span>
      <blockquote className="mt-1 flex-1 text-[0.95rem] leading-relaxed text-ink">{r.quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <Avatar mediaKey={r.avatarKey} size={44} />
        <span className="text-sm"><span className="block font-semibold text-ink">{r.author}</span><span className="block text-ink-soft">{r.context}</span></span>
        <span className="ml-auto"><Stars n={r.rating ?? 5} /></span>
      </figcaption>
    </figure>
  )
}

/** Static grid (used inside the Patient Center tab). */
export function ReviewList() {
  const { reviews, reviewsAreSamples } = useClinicInfo()
  return (
    <div>
      <ul className="grid gap-5 md:grid-cols-3">
        {reviews.slice(0, 3).map((r) => <li key={r.id}><ReviewCard r={r} /></li>)}
      </ul>
      {reviewsAreSamples && <p className="mt-5 text-sm text-ink-soft">Illustrative sample feedback — replace with verified patient reviews before launch.</p>}
    </div>
  )
}

/** Testimonials carousel: 3 / 2 / 1 per view, GSAP slide transitions, pagination dots. */
export default function Reviews({ headingAs = 'h2' }) {
  const { reviews, reviewsAreSamples } = useClinicInfo()
  const track = useRef(null)
  const root = useRef(null)
  const wide = useMediaQuery('(min-width: 1024px)')
  const mid = useMediaQuery('(min-width: 640px)')
  const perView = wide ? 3 : mid ? 2 : 1
  const n = reviews.length
  const pages = Math.ceil(n / perView)
  const [page, setPage] = useState(0)
  const current = Math.min(page, pages - 1)
  const start = Math.min(current * perView, n - perView)

  useGSAP(() => { MotionPreset.slideTo(track.current, -(start * 100) / n) }, { scope: root, dependencies: [start, n] })

  const go = (p) => setPage((p + pages) % pages)

  return (
    <section ref={root} className="wrap py-16 md:py-24" aria-labelledby="reviews-title" aria-roledescription="carousel">
      <SectionHeading as={headingAs} eyebrow="Patient Testimonials" title="What Our Patients Are Saying" />
      <div className="overflow-hidden" data-reveal>
        <ul ref={track} className="flex" style={{ width: `${(n / perView) * 100}%` }} aria-live="polite">
          {reviews.map((r, i) => (
            <li key={r.id} className="px-2.5" style={{ flex: `0 0 ${100 / n}%` }} aria-hidden={i < start || i >= start + perView}>
              <ReviewCard r={r} />
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 flex items-center justify-center gap-4" data-reveal>
        <button type="button" onClick={() => go(current - 1)} aria-label="Previous reviews" className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-accent hover:bg-paper-2"><Icon name="arrow" size={16} className="rotate-180" /></button>
        <div className="flex gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" onClick={() => go(i)} aria-label={`Show reviews page ${i + 1}`} aria-current={i === current}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? 'w-7 bg-accent' : 'w-2.5 bg-line hover:bg-accent/40'}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(current + 1)} aria-label="Next reviews" className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-accent hover:bg-paper-2"><Icon name="arrow" size={16} /></button>
      </div>
      {reviewsAreSamples && <p className="mt-6 text-center text-sm text-ink-soft">Illustrative sample feedback — replace with verified patient reviews before launch.</p>}
    </section>
  )
}
