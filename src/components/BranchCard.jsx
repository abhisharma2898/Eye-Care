import { useAppointmentModal } from '../hooks/useAppointmentModal'
import Icon from './ui/Icon'
import HoursTable from './ui/HoursTable'

/** Presentational card for one ClinicBranch instance. */
export default function BranchCard({ branch }) {
  const { openAppointment } = useAppointmentModal()
  return (
    <article data-reveal className="card-line flex flex-col gap-8 p-7 md:p-9" aria-labelledby={`branch-${branch.slug}`}>
      <header>
        <p className="eyebrow mb-3">{branch.region} branch</p>
        <h3 id={`branch-${branch.slug}`} className="display-md">{branch.city}</h3>
      </header>

      <address className="space-y-4 not-italic">
        <p className="flex gap-4">
          <Icon name="pin" className="mt-1 shrink-0 text-accent" />
          <span>
            {branch.address}{branch.postal && <> – <span className="tnum">{branch.postal}</span></>}
            {branch.landmark && <span className="mt-1 block text-sm text-ink-soft">Landmark: {branch.landmark}</span>}
          </span>
        </p>
        <p className="flex gap-4">
          <Icon name="phone" className="mt-1 shrink-0 text-accent" />
          <a href={branch.getTelHref()} className="tnum link-underline text-lg">{branch.getDisplayPhone()}</a>
        </p>
      </address>

      <div className="flex flex-wrap gap-3">
        <a href={branch.getTelHref()} className="btn btn-primary btn-sm"><Icon name="phone" size={16} /> Call {branch.city}</a>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => openAppointment('', branch.slug)}>Book at {branch.city}</button>
        <a href={branch.getMapsUrl()} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">Directions <Icon name="arrow-up-right" size={16} /></a>
      </div>

      <section aria-label={`${branch.city} hours`}>
        <h4 className="eyebrow mb-3 !font-sans">Hours</h4>
        <HoursTable branch={branch} compact />
      </section>
    </article>
  )
}
