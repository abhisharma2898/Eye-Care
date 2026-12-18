import { useState } from 'react'
import { Link } from 'react-router-dom'
import { routeRegistry } from '../core/registry/RouteRegistry'
import { NAV_GROUPS } from '../core/models/PageDefinition'
import { useNavigation, useClinicInfo, useBranches, useServices } from '../hooks/useClinicData'
import { useNewsletter } from '../hooks/useNewsletter'
import Icon from './ui/Icon'

export default function Footer() {
  useNavigation()
  const { info } = useClinicInfo()
  const branches = useBranches()
  const services = useServices().slice(0, 7)
  const { subscribe } = useNewsletter()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)

  // Quick links = every header page + footer-group pages (excluding link-only legal entries), from RouteRegistry.
  const quick = [...routeRegistry.getByGroup(NAV_GROUPS.HEADER), ...routeRegistry.getByGroup(NAV_GROUPS.FOOTER).filter((p) => !p.meta.linkOnly)]
  const legal = routeRegistry.getByGroup(NAV_GROUPS.FOOTER).filter((p) => p.meta.linkOnly)

  const onSubmit = (e) => {
    e.preventDefault()
    const r = subscribe(email)
    if (!r.ok) return setStatus({ tone: 'error', text: r.error })
    setStatus({ tone: 'ok', text: r.duplicate ? 'You’re already on the list.' : 'Thanks — saved on this device.' })
    if (!r.duplicate) setEmail('')
  }

  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-accent-deep"><Icon name="eye" size={22} /></span>
            <span className="leading-none">
              <span className="block text-[1.2rem] font-extrabold tracking-tight">Bhardwaj</span>
              <span className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-white/60">Eye Care</span>
            </span>
          </div>
          <p className="mt-5 text-sm text-white/65">Providing exceptional eye care with compassion, careful diagnosis and integrity — in {branches.map((b) => b.city).join(' and ')}.</p>
        </div>

        <nav aria-label="Quick links" className="md:col-span-2">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-white">Quick Links</h2>
          <ul className="space-y-2.5 text-sm text-white/70">
            {quick.map((p) => <li key={p.id}><Link to={p.path} className="link-underline hover:text-white">{p.label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Services" className="md:col-span-2">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-white">Services</h2>
          <ul className="space-y-2.5 text-sm text-white/70">
            {services.map((s) => <li key={s.id}><Link to={s.getRoute()} className="link-underline hover:text-white">{s.title}</Link></li>)}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-white">Contact Us</h2>
          <div className="space-y-5 text-sm text-white/70">
            {branches.map((b) => (
              <address key={b.id} className="not-italic">
                <p className="font-semibold text-white">{b.city} branch</p>
                <p className="mt-1 flex gap-2"><Icon name="pin" size={16} className="mt-0.5 shrink-0" /><span>{b.address}{b.postal && <> – <span className="tnum">{b.postal}</span></>}</span></p>
                <p className="tnum mt-1.5 flex items-center gap-2"><Icon name="phone" size={16} /><a href={b.getTelHref()} className="link-underline text-white">{b.getDisplayPhone()}</a></p>
              </address>
            ))}
            <p className="flex gap-2 text-white/60"><Icon name="clock" size={16} className="mt-0.5 shrink-0" /> Hours to be confirmed — please call your branch.</p>
          </div>
        </div>

        <div className="md:col-span-2">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-white">Newsletter</h2>
          <p className="text-sm text-white/70">Stay updated with eye care tips and clinic news.</p>
          <form onSubmit={onSubmit} noValidate className="mt-4 grid gap-3">
            <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
            <input id="newsletter-email" type="email" autoComplete="email" placeholder="Your email address" value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus(null) }}
              className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none" />
            <button type="submit" className="btn btn-white justify-center">Subscribe</button>
            <p role="status" className={`min-h-5 text-xs ${status?.tone === 'error' ? 'text-[#ffb4a2]' : 'text-white/70'}`}>{status?.text}</p>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col justify-between gap-2 py-6 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {info.name}. All rights reserved.</p>
          <ul className="flex gap-5">{legal.map((p) => <li key={p.id}><Link to={p.path} className="link-underline hover:text-white">{p.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  )
}
