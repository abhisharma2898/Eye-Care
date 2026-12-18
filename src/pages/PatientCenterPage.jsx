import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import SectionHeading from '../components/ui/SectionHeading'
import PatientCenter from '../components/PatientCenter'

export default function PatientCenterPage() {
  usePageMeta('Patient Center', 'Patient forms, contact lens reorders, insurance lookup and privacy notice.')
  const ref = usePageMotion()
  return (
    <div ref={ref} className="wrap pt-14 md:pt-24">
      <SectionHeading as="h1" eyebrow="Patient Center" title="Everything before your visit, in one place." emphasis={['before']} align="split"
        lede="Nothing here leaves your device — drafts and requests are stored in your browser only." />
      <PatientCenter />
    </div>
  )
}
