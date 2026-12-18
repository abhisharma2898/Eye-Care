import { useRef, useState } from 'react'
import { useGSAP } from '../lib/gsap'
import { MotionPreset } from '../core/registry/MotionPreset'
import { useClinicInfo } from '../hooks/useClinicData'
import Icon from './ui/Icon'
import MaskedText from './ui/MaskedText'

/**
 * Pinned editorial section (≥ 900px, motion allowed): the viewport holds while
 * scroll scrubs through the four steps and the indicator stays in sync.
 * Narrow screens / reduced motion get a plain stacked list — same content.
 */
export default function PatientJourney() {
  const root = useRef(null)
  const { journey } = useClinicInfo()
  const [active, setActive] = useState(0)


  useGSAP(() => {
    // Headline reveal comes from the page-level usePageMotion binding.
    MotionPreset.pinnedSteps(root.current, {
      onStep: setActive,
    })
  }, { scope: root })

  return (
    <section ref={root} className="border-y border-line bg-paper-2" aria-labelledby="journey-title">
      <div className="wrap grid w-full gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10 lg:py-0">
        {/* Left: heading + synchronized step indicator */}
        <div className="lg:col-span-5 lg:self-center">
          <p className="eyebrow mb-5">The patient journey</p>
          <h2 id="journey-title" className="display-lg" data-mask>
            <MaskedText text="From check-in to clearer days." emphasis={['clearer']} />
          </h2>

          <ol className="relative mt-12 hidden lg:block" aria-label="Journey steps">
            <span className="absolute bottom-3 left-[15px] top-3 w-px bg-line" aria-hidden="true" />
            <span data-journey-bar className="journey-bar absolute bottom-3 left-[15px] top-3 w-px scale-y-0 bg-clay" aria-hidden="true" />
            {journey.map((step, i) => (
              <li key={step.key} aria-current={active === i ? 'step' : undefined}
                className={`relative flex items-center gap-5 py-3.5 transition-opacity duration-500 ${active === i ? 'opacity-100' : 'opacity-40'}`}>
                <span className={`tnum relative z-10 grid h-8 w-8 place-items-center rounded-full border text-xs transition-colors duration-500 ${
                  active >= i ? 'border-clay bg-clay text-paper' : 'border-line bg-paper-2'}`}>
                  {i + 1}
                </span>
                <span className="font-display text-2xl font-light tracking-tight">{step.label}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Right: panels (stacked by default, layered when pinned) */}
        <div className="lg:col-span-7 lg:self-center">
          <div className="journey-stage">
            {journey.map((step, i) => (
              <article key={step.key} data-journey-panel
                className="journey-panel card-line">
                <div className="flex items-start justify-between">
                  <span className="journey-num font-display tnum font-light leading-none text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="eyebrow rounded-full border border-line px-3 py-1.5">{step.minutes}</span>
                </div>
                <div>
                  <div className="mb-4 flex items-center gap-3 text-accent">
                    <Icon name={step.iconKey} size={26} />
                    <span className="eyebrow !text-accent lg:hidden">{step.label}</span>
                  </div>
                  <h3 className="display-md">{step.title}</h3>
                  <p className="mt-4 max-w-xl text-ink-soft">{step.body}</p>
                  <ul className="mt-6 grid gap-2 border-t border-line pt-5 text-sm sm:grid-cols-1">
                    {step.points.map((p) => (
                      <li key={p} className="flex items-center gap-3"><Icon name="check" size={16} className="text-ok" /> {p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
