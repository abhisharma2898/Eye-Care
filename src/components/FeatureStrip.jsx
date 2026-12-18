import { useClinicInfo } from '../hooks/useClinicData'
import Icon from './ui/Icon'

/** Four-column strip that overlaps the hero's curved edge. */
export default function FeatureStrip() {
  const { features } = useClinicInfo()
  return (
    <section className="wrap relative z-10 -mt-20 md:-mt-24" aria-label="Why choose us">
      <ul className="card-line grid overflow-hidden !rounded-[20px] sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <li key={f.key} data-reveal className="group relative px-6 py-8 text-center">
            {i > 0 && <span data-divider="v" className="absolute bottom-6 left-0 top-6 hidden w-px bg-line lg:block" aria-hidden="true" />}
            <span className="mx-auto mb-4 block w-fit text-accent transition duration-500 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1 group-hover:scale-110">
              <Icon name={f.iconKey} size={36} strokeWidth={1.3} />
            </span>
            <h3 className="text-[0.95rem] font-bold tracking-tight">{f.title}</h3>
            <p className="mx-auto mt-2 max-w-[15rem] text-sm text-ink-soft">{f.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
