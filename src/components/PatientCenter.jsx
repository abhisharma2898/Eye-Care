import { useCallback, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePatientCenterData, useServices, useBranches } from '../hooks/useClinicData'
import { useAppointments } from '../hooks/useAppointments'
import { useAppointmentModal } from '../hooks/useAppointmentModal'
import { usePatientDraftStatuses } from '../hooks/usePatientDraft'
import { formatDate } from '../lib/format'
import { APPOINTMENT_STATUS } from '../core/models/Appointment'
import Icon from './ui/Icon'
import Modal from './ui/Modal'
import BranchCallLinks from './ui/BranchCallLinks'
import SchemaForm from './SchemaForm'
import { ReviewList } from './Reviews'

const TONES = {
  ok: 'bg-ok/12 text-ok border-ok/30',
  accent: 'bg-accent/10 text-accent border-accent/30',
  clay: 'bg-clay/10 text-clay border-clay/30',
  muted: 'bg-paper-2 text-ink-soft border-line',
}

function Badge({ tone = 'muted', children }) {
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${TONES[tone]}`}>{children}</span>
}

/** Tabbed patient workflows. Active tab lives in `?tab=` so every tab is linkable. */
export default function PatientCenter() {
  const { tabs, defaultTab } = usePatientCenterData()
  const [params, setParams] = useSearchParams()
  const requested = params.get('tab')
  const active = tabs.some((t) => t.key === requested) ? requested : defaultTab
  const tabRefs = useRef({})

  const select = (key, focus = false) => {
    setParams({ tab: key }, { replace: true })
    if (focus) tabRefs.current[key]?.focus()
  }

  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.key === active)
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (move) { e.preventDefault(); select(tabs[(i + move + tabs.length) % tabs.length].key, true) }
    if (e.key === 'Home') { e.preventDefault(); select(tabs[0].key, true) }
    if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1].key, true) }
  }

  const panels = { forms: <FormsPanel />, lens: <LensPanel />, insurance: <InsurancePanel />, requests: <RequestsPanel />, privacy: <PrivacyPanel />, reviews: <ReviewList /> }
  const current = tabs.find((t) => t.key === active)

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div role="tablist" aria-label="Patient Center" aria-orientation="vertical" onKeyDown={onKeyDown}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:col-span-3 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {tabs.map((t) => {
          const selected = t.key === active
          return (
            <button key={t.key} ref={(el) => { tabRefs.current[t.key] = el }} role="tab" type="button"
              id={`tab-${t.key}`} aria-selected={selected} aria-controls={`panel-${t.key}`} tabIndex={selected ? 0 : -1}
              onClick={() => select(t.key)}
              className={`flex shrink-0 items-center gap-3 rounded-full border px-5 py-3 text-left text-[0.95rem] transition-colors lg:rounded-2xl ${
                selected ? 'border-ink bg-ink text-paper' : 'border-line bg-surface hover:border-ink'}`}>
              <Icon name={t.iconKey} size={19} /> {t.label}
            </button>
          )
        })}
      </div>

      <section role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} tabIndex={0} className="lg:col-span-9">
        <header className="mb-8 border-b border-line pb-6">
          <h2 className="display-md">{current.label}</h2>
          <p className="mt-2 text-ink-soft">{current.blurb}</p>
        </header>
        {panels[active]}
      </section>
    </div>
  )
}

/* ---------------------------- Forms ---------------------------- */
function FormsPanel() {
  const { forms } = usePatientCenterData()
  const statuses = usePatientDraftStatuses()
  const [openKey, setOpenKey] = useState(null)

  const statusBadge = (key) =>
    statuses[key] === 'complete' ? <Badge tone="ok">Completed</Badge>
      : statuses[key] === 'draft' ? <Badge tone="accent">Draft saved</Badge>
        : <Badge>Not started</Badge>

  return (
    <ul className="grid gap-4">
      {forms.map((form) => {
        const open = openKey === form.key
        return (
          <li key={form.key} className="card-line p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-light tracking-tight">{form.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{form.summary} · <span className="tnum">{form.estimate}</span></p>
              </div>
              <div className="flex items-center gap-3">
                {statusBadge(form.key)}
                <button type="button" className="btn btn-ghost btn-sm" aria-expanded={open} aria-controls={`form-${form.key}`}
                  onClick={() => setOpenKey(open ? null : form.key)}>
                  {open ? 'Close' : statuses[form.key] ? 'Edit' : 'Start'}
                </button>
              </div>
            </div>
            <div id={`form-${form.key}`} className="expand" data-open={open}>
              <div><div className="pt-6">{open && <SchemaForm schema={form} />}</div></div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/* ------------------------ Contact lens reorder ------------------------ */
function LensPanel() {
  const { lensForm } = usePatientCenterData()
  return (
    <div className="grid gap-8">
      <p className="rounded-2xl bg-paper-2 p-5 text-sm text-ink-soft">
        This saves a draft on your device — it does not place an order. When you’re ready, call your branch and we’ll confirm your prescription and arrange your lenses.
      </p>
      <BranchCallLinks variant="buttons" />
      <div className="card-line p-6 md:p-8">
        <h3 className="font-display mb-6 text-2xl font-light tracking-tight">{lensForm.title}</h3>
        <SchemaForm schema={lensForm} allowComplete={false} />
      </div>
    </div>
  )
}

/* -------------------------- Insurance & payment -------------------------- */
function InsurancePanel() {
  const { insurancePlans, insuranceStatusLabels, paymentOptions } = usePatientCenterData()
  const [query, setQuery] = useState('')
  const results = useMemo(
    () => insurancePlans.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase())),
    [insurancePlans, query],
  )

  return (
    <div className="grid gap-10">
      <div>
        <label htmlFor="plan-search" className="field-label">Search your insurance plan</label>
        <div className="relative">
          <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input id="plan-search" type="search" className="field !pl-11" placeholder="e.g. VisionPlus" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface" aria-live="polite">
          {results.map((p) => {
            const s = insuranceStatusLabels[p.status]
            return (
              <li key={p.name} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div><p className="font-normal">{p.name}</p><p className="text-sm text-ink-soft">{p.note}</p></div>
                <Badge tone={s.tone}>{s.label}</Badge>
              </li>
            )
          })}
          {results.length === 0 && (
            <li className="p-5 text-ink-soft">No match. Please call your branch and we’ll check your cover.<BranchCallLinks className="mt-3" /></li>
          )}
        </ul>
      </div>
      <div>
        <h3 className="font-display mb-4 text-2xl font-light tracking-tight">Payment options</h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {paymentOptions.map((o) => (
            <li key={o} className="flex items-center gap-3 rounded-xl border border-line p-4 text-[0.95rem]">
              <Icon name="card" size={20} className="shrink-0 text-accent" /> {o}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------------------------- My requests ---------------------------- */
function RequestsPanel() {
  const { appointments, cancel, remove } = useAppointments()
  const { openAppointment } = useAppointmentModal()
  const services = useServices()
  const branches = useBranches()
  const branchOf = (slug) => branches.find((b) => b.slug === slug)?.city
  const titleOf = (slug) => services.find((s) => s.slug === slug)?.title ?? slug

  if (appointments.length === 0) {
    return (
      <div className="card-line grid place-items-start gap-5 p-8">
        <p className="font-display text-2xl font-light">No requests yet.</p>
        <p className="text-ink-soft">Requests you make are saved on this device so you can find them later.</p>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => openAppointment()}>Request an appointment</button>
      </div>
    )
  }
  return (
    <ul className="grid gap-4">
      {appointments.map((a) => {
        const cancelled = a.status === APPOINTMENT_STATUS.CANCELLED
        return (
          <li key={a.id} className={`card-line flex flex-wrap items-center justify-between gap-4 p-6 ${cancelled ? 'opacity-60' : ''}`}>
            <div>
              <p className="font-display text-xl font-light tracking-tight">{titleOf(a.serviceSlug)}</p>
              <p className="tnum text-sm text-ink-soft">{a.patientName} · {branchOf(a.branchSlug) ? `${branchOf(a.branchSlug)} · ` : ''}{formatDate(a.preferredDate)} · {a.phone}</p>
              {a.notes && <p className="mt-1 text-sm text-ink-soft">“{a.notes}”</p>}
            </div>
            <div className="flex items-center gap-3">
              <Badge tone={cancelled ? 'muted' : 'accent'}>{cancelled ? 'Cancelled' : 'Awaiting confirmation'}</Badge>
              {!cancelled && <button type="button" className="btn btn-ghost btn-sm" onClick={() => cancel(a.id)}>Cancel</button>}
              <button type="button" className="btn btn-sm border-transparent text-ink-soft underline" onClick={() => remove(a.id)}>Delete</button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/* ----------------------------- Privacy notice ----------------------------- */
function PrivacyPanel() {
  const { privacyNotice } = usePatientCenterData()
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  return (
    <div className="grid max-w-2xl gap-6">
      <p className="text-ink-soft">
        We take your privacy seriously. Read how your health information is used, what rights you have and how this
        website treats the data you type into it.
      </p>
      <div><button type="button" className="btn btn-primary" onClick={() => setOpen(true)}><Icon name="shield" size={18} /> Read the privacy notice</button></div>
      <Modal open={open} onClose={close} title={privacyNotice.title} description={privacyNotice.updated} wide>
        <div className="space-y-6">
          {privacyNotice.sections.map((s) => (
            <section key={s.heading}>
              <h3 className="font-display text-xl font-normal tracking-tight">{s.heading}</h3>
              <p className="mt-1 text-ink-soft">{s.body}</p>
            </section>
          ))}
          <button type="button" className="btn btn-ghost btn-sm" onClick={close}>Close</button>
        </div>
      </Modal>
    </div>
  )
}
