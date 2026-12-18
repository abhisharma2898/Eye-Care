import { Link } from 'react-router-dom'
import { usePatientCenterData } from '../hooks/useClinicData'
import SectionHeading from './ui/SectionHeading'
import Icon from './ui/Icon'
import { ParallaxFrame } from './ui/Art'

export default function PatientCenterPreview() {
  const { tabs } = usePatientCenterData()
  return (
    <section className="wrap py-24 md:py-36" aria-labelledby="pc-preview">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Patient Center" title="Do the paperwork on your couch." emphasis={['couch.']}
            lede="Forms, lens reorders and insurance answers — ready before you arrive. Everything you type stays on your device.">
            <Link to="/patient-center" className="btn btn-primary btn-sm" data-magnetic>Open Patient Center <Icon name="arrow" size={16} /></Link>
          </SectionHeading>
          <ParallaxFrame art="lens" strength={6} data-reveal className="hidden aspect-[4/3] rounded-[24px] border border-line lg:block" />
        </div>
        <ul className="grid content-start gap-3 lg:col-span-7">
          {tabs.map((t) => (
            <li key={t.key} data-reveal>
              <Link to={`/patient-center?tab=${t.key}`}
                className="group flex items-center gap-5 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-ink">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper-2 text-accent"><Icon name={t.iconKey} /></span>
                <span className="flex-1">
                  <span className="block font-display text-xl font-light tracking-tight">{t.label}</span>
                  <span className="text-sm text-ink-soft">{t.blurb}</span>
                </span>
                <Icon name="arrow" className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
