/** "13:30" -> "1:30 PM" */
export function formatTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`
}

/** Local YYYY-MM-DD for a Date (not UTC). */
export function toDateInputValue(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  })
}

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

/** hours: [{ dayIndex, open, close }] where open/close are "HH:MM" or null (closed). */
export function isOpenNow(hours, now = new Date()) {
  const today = hours.find((h) => h.dayIndex === now.getDay())
  if (!today || !today.open) return false
  const minutes = now.getHours() * 60 + now.getMinutes()
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
  return minutes >= toMin(today.open) && minutes < toMin(today.close)
}
