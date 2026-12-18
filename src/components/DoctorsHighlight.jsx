import { Link } from 'react-router-dom'
import { useDoctors } from '../hooks/useClinicData'
import SectionHeading from './ui/SectionHeading'
import DoctorCard from './DoctorCard'
import Icon from './ui/Icon'

export default function DoctorsHighlight({ limit = 3 }) {
  const doctors = useDoctors().slice(0, limit)
  return (
    <section className="wrap py-24 md:py-36" aria-labelledby="doctors-highlight">
      <SectionHeading eyebrow="Your care team" title="Doctors who take the time to explain." emphasis={['explain.']} align="split"
        lede="Small team, long appointments, and the same faces every visit.">
        <Link to="/doctors" className="btn btn-ghost btn-sm" data-magnetic>Meet the team <Icon name="arrow" size={16} /></Link>
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-3">
        {doctors.map((d) => <DoctorCard key={d.id} doctor={d} expandable={false} />)}
      </div>
    </section>
  )
}
