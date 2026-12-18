import { formatTime, isOpenNow } from '../../lib/format'

/**
 * A branch's hours with tabular numerals. While `branch.hoursConfirmed` is false it shows a clear
 * "to be confirmed" notice (no invented times, no open/closed status).
 */
export default function HoursTable({ branch, compact = false, className = '' }) {
  const confirmed = branch.hoursConfirmed
  const now = new Date()
  const today = now.getDay()
  const open = confirmed && isOpenNow(branch.hours, now)
  // Monday-first display order
  const ordered = [...branch.hours].sort((a, b) => ((a.dayIndex + 6) % 7) - ((b.dayIndex + 6) % 7))

  return (
    <div className={className}>
      {confirmed ? (
        <p className="mb-3 flex items-center gap-2 text-sm">
          <span className={`h-2 w-2 rounded-full ${open ? 'bg-ok' : 'bg-clay'}`} aria-hidden="true" />
          <span className="font-medium">{open ? 'Open now' : 'Closed right now'}</span>
        </p>
      ) : (
        <p className="mb-3 rounded-xl border border-dashed border-clay/50 bg-clay/8 px-4 py-3 text-sm text-ink-soft">
          <strong className="font-medium text-ink">Hours to be confirmed.</strong> Please call the {branch.city} branch before visiting.
        </p>
      )}
      <table className="tnum w-full border-collapse text-left">
        <caption className="sr-only">{branch.city} branch hours</caption>
        <tbody>
          {ordered.map((h) => {
            const isToday = confirmed && h.dayIndex === today
            return (
              <tr key={h.day} className={`border-t border-line ${isToday ? 'font-medium text-ink' : 'text-ink-soft'}`}>
                <th scope="row" className={`font-[inherit] ${compact ? 'py-1.5 text-sm' : 'py-3'} pr-4`}>
                  {compact ? h.day.slice(0, 3) : h.day}
                  {isToday && <span className="eyebrow ml-2 text-clay">Today</span>}
                </th>
                <td className={`${compact ? 'py-1.5 text-sm' : 'py-3'} text-right`}>
                  {!confirmed ? 'To be confirmed' : h.open ? `${formatTime(h.open)} – ${formatTime(h.close)}` : 'Closed'}
                </td>
              </tr>
            )
          })}
          <tr className="border-t border-line" aria-hidden="true"><td colSpan="2" /></tr>
        </tbody>
      </table>
    </div>
  )
}
