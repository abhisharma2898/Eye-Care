import { useAppointmentModal } from '../hooks/useAppointmentModal'
import MaskedText from './ui/MaskedText'
import Icon from './ui/Icon'
import BranchCallLinks from './ui/BranchCallLinks'
import Photo from './ui/Photo'

/** Deep-blue appointment banner: interior frame with parallax, ambient light sheen on scroll. */
export default function CtaBand({ serviceSlug = '', title = 'Schedule Your Appointment Today', subtitle = 'We’re here to help you see life clearly.' }) {
  const { openAppointment } = useAppointmentModal()
  return (
    <section className="wrap py-10 md:py-14" aria-label="Book an appointment">
      <div className="relative grid overflow-hidden rounded-[22px] bg-accent-deep text-white md:grid-cols-12">
        <div className="relative z-10 p-8 md:col-span-7 md:p-12">
          <div className="flex items-start gap-5">
            <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-xl bg-white/12 sm:grid"><Icon name="calendar" size={26} /></span>
            <div>
              <h2 className="display-md !text-[clamp(1.6rem,2.8vw,2.4rem)] text-white" data-mask><MaskedText text={title} /></h2>
              <p className="mt-2 text-white/80" data-reveal>{subtitle}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3" data-reveal>
            <button type="button" className="btn btn-white" data-magnetic onClick={() => openAppointment(serviceSlug)}>
              Book an Appointment <Icon name="calendar" size={16} />
            </button>
            <BranchCallLinks variant="dark" />
          </div>
        </div>
        <div className="relative min-h-[200px] md:col-span-5">
          <Photo mediaKey="banner-interior" parallax={7} sizes="(min-width: 768px) 40vw, 100vw" className="absolute inset-0" />
          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-accent-deep to-transparent" aria-hidden="true" />
        </div>
        <span data-sheen className="sheen" aria-hidden="true" />
      </div>
    </section>
  )
}
