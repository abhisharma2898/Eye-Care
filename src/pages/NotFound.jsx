import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound({ message = 'That page isn’t here.' }) {
  usePageMeta('Page not found')
  return (
    <div className="wrap grid min-h-[60vh] content-center gap-6 py-24">
      <p className="eyebrow">404</p>
      <h1 className="display-xl">{message}</h1>
      <div className="flex gap-3">
        <Link to="/" className="btn btn-primary">Back to home</Link>
        <Link to="/services" className="btn btn-ghost">Browse services</Link>
      </div>
    </div>
  )
}
