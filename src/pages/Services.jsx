import { useState } from 'react'
import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import { useServices, useServiceCategories } from '../hooks/useClinicData'
import SectionHeading from '../components/ui/SectionHeading'
import FilterPill from '../components/ui/FilterPill'
import ServiceCard from '../components/ServiceCard'
import CtaBand from '../components/CtaBand'

export default function Services() {
  usePageMeta('Eye Care Services', 'Comprehensive, pediatric, diabetic and medical eye exams, dry eye care, glasses and contact lenses.')
  const ref = usePageMotion()
  const [category, setCategory] = useState('all')
  const categories = useServiceCategories()
  const services = useServices(category)

  return (
    <div ref={ref}>
      <div className="wrap pt-14 md:pt-24">
        <SectionHeading as="h1" eyebrow="Services" title="Care for every eye, at every age." emphasis={['every']} align="split"
          lede="Pick a category or browse everything we offer. Each service page explains what to expect, in plain language." />

        <div role="group" aria-label="Filter services by category" className="mb-10 flex flex-wrap gap-2" data-reveal>
          {[{ key: 'all', label: 'All services' }, ...categories].map((c) => (
            <FilterPill key={c.key} active={category === c.key} onClick={() => setCategory(c.key)}>{c.label}</FilterPill>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
      </div>
      <div className="mt-24"><CtaBand /></div>
    </div>
  )
}
