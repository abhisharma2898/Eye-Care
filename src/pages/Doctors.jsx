import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import { useDoctors } from '../hooks/useClinicData'
import SectionHeading from '../components/ui/SectionHeading'
import DoctorCard from '../components/DoctorCard'
import CtaBand from '../components/CtaBand'

export default function Doctors() {
  usePageMeta('Doctors & Team', 'Meet our optometrists and opticians.')
  const ref = usePageMotion()
  const doctors = useDoctors()
  return (
    <div ref={ref}>
      <div className="wrap pt-14 md:pt-24">
        <SectionHeading as="h1" eyebrow="Doctors & team" title="The people behind your care." emphasis={['people']} align="split"
          lede="Tap any card to read about training, specialties and the days each person is in the clinic." />
        <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
        </div>
        <p className="mt-6 text-sm text-ink-soft" data-reveal>Placeholder team profiles — replace with your real staff before launch.</p>
      </div>
      <div className="mt-24"><CtaBand title="Meet us in person." /></div>
    </div>
  )
}
