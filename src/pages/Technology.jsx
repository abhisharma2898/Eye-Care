import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import SectionHeading from '../components/ui/SectionHeading'
import PatientJourney from '../components/PatientJourney'
import CtaBand from '../components/CtaBand'

export default function Technology() {
  usePageMeta('Technology & Process', 'How a visit to Bhardwaj Eye Care works, from check-in and diagnostics to specialist review and custom optics.')
  const ref = usePageMotion()
  return (
    <div ref={ref}>
      <div className="wrap pt-14 md:pt-20">
        <SectionHeading as="h1" eyebrow="Technology" title="Precise diagnostics, clearly explained"
          lede="Scroll through a visit step by step — from check-in to the glasses or lenses made for you." />
      </div>
      <PatientJourney />
      <CtaBand />
    </div>
  )
}
