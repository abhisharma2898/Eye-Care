import { Link, useParams } from 'react-router-dom'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import { useService, useRelatedServices } from '../hooks/useClinicData'
import { useAppointmentModal } from '../hooks/useAppointmentModal'
import { serviceCategories } from '../data/services'
import MaskedText from '../components/ui/MaskedText'
import Icon from '../components/ui/Icon'
import { ParallaxFrame } from '../components/ui/Art'
import ServiceCard from '../components/ServiceCard'
import CtaBand from '../components/CtaBand'
import NotFound from './NotFound'

function List({ title, items }) {
  if (!items?.length) return null
  return (
    <section data-reveal>
      <h2 className="eyebrow mb-4">{title}</h2>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 border-t border-line pt-3"><Icon name="check" size={18} className="mt-1 shrink-0 text-ok" /> {i}</li>
        ))}
      </ul>
    </section>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = useService(slug)
  const related = useRelatedServices(slug)
  const { openAppointment } = useAppointmentModal()
  usePageMeta(service?.seoMeta.title ?? 'Service not found', service?.seoMeta.description)
  const ref = usePageMotion([slug])

  if (!service) return <NotFound message="We couldn’t find that service." />
  const d = service.clinicalDetails

  return (
    <div ref={ref}>
      <div className="wrap pt-10 md:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-ink-soft">
          <Link to="/services" className="link-underline">Services</Link> <span aria-hidden="true">/</span>{' '}
          <span className="text-ink">{service.title}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <Icon name={service.iconKey} size={20} className="text-accent" /> {serviceCategories[service.category]?.label}
            </p>
            <h1 className="display-xl !text-[clamp(2.6rem,6.4vw,5.6rem)]" data-mask><MaskedText text={service.title} /></h1>
            <p className="mt-8 max-w-xl text-lg text-ink-soft" data-reveal>{d.overview}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4" data-reveal>
              <button type="button" className="btn btn-primary" data-magnetic onClick={() => openAppointment(service.slug)}>
                Book this visit <Icon name="arrow" size={18} />
              </button>
              <p className="tnum flex items-center gap-2 text-sm text-ink-soft"><Icon name="clock" size={18} /> Typical visit: {service.duration}</p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <ParallaxFrame art={service.category === 'optical' ? 'frame' : service.category === 'specialty' ? 'lens' : 'eye'}
              className="aspect-[4/5] rounded-[28px] border border-line" strength={7} />
          </div>
        </div>

        <div className="mt-24 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <List title="What to expect" items={d.whatToExpect} />
          <List title="Who it’s for" items={d.idealFor} />
          <List title="How to prepare" items={d.preparation} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="wrap mt-32" aria-labelledby="related">
          <h2 id="related" className="display-md mb-8" data-reveal>Related services</h2>
          <div className="grid gap-4 md:grid-cols-3">{related.map((s) => <ServiceCard key={s.id} service={s} />)}</div>
        </section>
      )}
      <div className="mt-16"><CtaBand serviceSlug={service.slug} /></div>
    </div>
  )
}
