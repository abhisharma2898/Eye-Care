import { useId, useState } from 'react'
import Icon from './ui/Icon'

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** Expandable bio/credential card for a Doctor instance. */
export default function DoctorCard({ doctor, defaultOpen = false, expandable = true }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()

  return (
    <article data-reveal className="card-line flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] bg-paper-2">
        {doctor.portraitUrl ? (
          <img src={doctor.portraitUrl} alt={`Portrait of ${doctor.getFormattedTitle()}`} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="grid h-full place-items-center">
            <span className="font-display text-7xl font-light text-accent/80" aria-hidden="true">{doctor.getInitials()}</span>
          </div>
        )}
        <span className="eyebrow absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-ink">{doctor.role}</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-light tracking-tight">{doctor.getFormattedTitle()}</h3>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Specialties">
          {doctor.specialties.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1 text-xs">{s}</li>
          ))}
        </ul>

        {expandable && (
          <>
            <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}
              className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm font-medium">
              {open ? 'Hide bio' : 'Read bio & credentials'}
              <Icon name="plus" size={18} className={`transition-transform duration-500 ${open ? 'rotate-45' : ''}`} />
            </button>
            <div id={panelId} className="expand" data-open={open}>
              <div>
                <div className="space-y-5 pt-5 text-[0.95rem]">
                  <p className="text-ink-soft">{doctor.bio}</p>
                  {doctor.education.length > 0 && (
                    <div>
                      <h4 className="eyebrow mb-2 !font-sans">Credentials</h4>
                      <ul className="space-y-1 text-ink-soft">
                        {doctor.education.map((e) => <li key={e}>{e}</li>)}
                      </ul>
                    </div>
                  )}
                  {doctor.availability.days.length > 0 && (
                  <div>
                    <h4 className="eyebrow mb-2 !font-sans">Availability</h4>
                    <p className="flex flex-wrap gap-1.5" aria-label={`Works ${doctor.availability.days.join(', ')}`}>
                      {WEEK.map((d) => (
                        <span key={d} className={`tnum rounded-md px-2 py-1 text-xs ${doctor.isAvailableOn(d) ? 'bg-ink text-paper' : 'border border-line text-ink-soft/60'}`}>{d}</span>
                      ))}
                    </p>
                    {doctor.availability.note && <p className="mt-2 text-sm text-ink-soft">{doctor.availability.note}</p>}
                  </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </article>
  )
}
