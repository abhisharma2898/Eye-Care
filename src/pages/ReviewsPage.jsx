import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import Reviews from '../components/Reviews'
import CtaBand from '../components/CtaBand'

export default function ReviewsPage() {
  usePageMeta('Patient Reviews', 'What patients say about Bhardwaj Eye Care.')
  const ref = usePageMotion()
  return (
    <div ref={ref}>
      <div className="pt-8"><Reviews headingAs="h1" /></div>
      <CtaBand />
    </div>
  )
}
