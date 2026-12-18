import { Link } from 'react-router-dom'
import { useFeaturedServices } from '../hooks/useClinicData'
import SectionHeading from './ui/SectionHeading'
import ServiceCard from './ServiceCard'
import Icon from './ui/Icon'

export default function ServicesOverview() {
  const services = useFeaturedServices(6)
  return (
    <section className="wrap pb-6 pt-20 md:pt-28" aria-labelledby="services-overview">
      <SectionHeading eyebrow="Our Services" title="Comprehensive Eye Care for You & Your Family" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {services.map((s) => <ServiceCard key={s.id} service={s} />)}
      </div>
      <div className="mt-10 flex justify-center" data-reveal>
        <Link to="/services" className="btn btn-primary" data-magnetic>View All Services <Icon name="arrow" size={16} /></Link>
      </div>
    </section>
  )
}
