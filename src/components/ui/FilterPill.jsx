/**
 * The one filter/segment pill used site-wide. All colours (active, inactive, hover, focus) live in the
 * `.pill` rules in index.css, keyed on `aria-pressed` / `data-active`, so a page can't drop the
 * selected state's white text by forgetting a utility class. The label sits in its own span.
 */
export default function FilterPill({ active, onClick, children, className = '' }) {
  return (
    <button type="button" aria-pressed={active} data-active={active} onClick={onClick} className={`pill ${className}`}>
      <span className="pill-label">{children}</span>
    </button>
  )
}
