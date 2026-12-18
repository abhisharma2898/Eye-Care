import { useBranches } from '../../hooks/useClinicData'
import Icon from './Icon'

/**
 * One clickable tel: link per branch.
 * variant: "buttons" (pill buttons), "inline" (plain links, list), "dark" (pill buttons on dark bg).
 */
export default function BranchCallLinks({ variant = 'inline', className = '' }) {
  const branches = useBranches()

  if (variant === 'inline') {
    return (
      <ul className={`space-y-1.5 ${className}`}>
        {branches.map((b) => (
          <li key={b.id}>
            <span className="text-ink-soft">{b.city}: </span>
            <a href={b.getTelHref()} className="tnum link-underline underline-offset-2">{b.getDisplayPhone()}</a>
          </li>
        ))}
      </ul>
    )
  }

  const style = variant === 'dark'
    ? 'btn border-paper/40 text-paper hover:bg-paper hover:text-ink'
    : 'btn btn-ghost'
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {branches.map((b) => (
        <a key={b.id} href={b.getTelHref()} className={style} aria-label={`Call ${b.city} branch ${b.getDisplayPhone()}`}>
          <Icon name="phone" size={18} /> {b.city} <span className="tnum">{b.getDisplayPhone()}</span>
        </a>
      ))}
    </div>
  )
}
