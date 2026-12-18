import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppointmentModal } from '../hooks/useAppointmentModal'
import { useAppointments } from '../hooks/useAppointments'
import { useServices, useBranches, useClinicInfo } from '../hooks/useClinicData'
import { toDateInputValue, formatDate } from '../lib/format'
import Modal from './ui/Modal'
import Icon from './ui/Icon'
import BranchCallLinks from './ui/BranchCallLinks'

const EMPTY = { patientName: '', phone: '', serviceSlug: '', branchSlug: '', preferredDate: '', notes: '' }

/** Global dialog. Validation lives in Appointment#validate; persistence in AppointmentRepository. */
export default function AppointmentModal() {
  const { open, serviceSlug, branchSlug, closeAppointment } = useAppointmentModal()
  // Modal mounts its children only while open, so the form state is fresh each time.
  return (
    <Modal open={open} onClose={closeAppointment} title="Request an appointment"
      description="Choose your branch, tell us what you need and when. We’ll call to confirm a time.">
      <AppointmentForm initialService={serviceSlug} initialBranch={branchSlug} onClose={closeAppointment} />
    </Modal>
  )
}

function AppointmentForm({ initialService, initialBranch, onClose }) {
  const services = useServices()
  const branches = useBranches()
  const { info } = useClinicInfo()
  const { submit } = useAppointments()
  const [values, setValues] = useState({ ...EMPTY, serviceSlug: initialService, branchSlug: initialBranch })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(null)
  const today = toDateInputValue()

  // Only offer services available at the chosen branch (all, unless a service restricts branchSlugs).
  const availableServices = values.branchSlug ? services.filter((s) => s.isOfferedAt(values.branchSlug)) : services

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const result = submit(values)
    if (!result.ok) {
      setErrors(result.errors)
      const first = Object.keys(result.errors)[0]
      document.getElementById(first === 'branchSlug' ? `appt-branch-${branches[0]?.slug}` : `appt-${first}`)?.focus()
      return
    }
    setSaved(result.appointment)
  }

  if (saved) {
    const service = services.find((s) => s.slug === saved.serviceSlug)
    const branch = branches.find((b) => b.slug === saved.branchSlug)
    return (
      <div role="status" className="space-y-6">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ok text-paper"><Icon name="check" size={28} /></span>
        <div>
          <p className="font-display text-2xl">Request saved, {saved.patientName.split(' ')[0]}.</p>
          <p className="mt-2 text-ink-soft">
            {service?.title} · {branch?.city} branch · {formatDate(saved.preferredDate)}. This site has no server, so your
            request is stored on this device only.{' '}
            <strong className="font-medium text-ink">Please call the {branch?.city} branch</strong> to confirm your time.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {branch && <a href={branch.getTelHref()} className="btn btn-primary"><Icon name="phone" size={18} /> Call {branch.city} <span className="tnum">{branch.getDisplayPhone()}</span></a>}
          <Link to="/patient-center?tab=requests" onClick={onClose} className="btn btn-ghost">View my requests</Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <fieldset aria-describedby={errors.branchSlug ? 'err-branchSlug' : undefined}>
        <legend className="field-label">Preferred branch</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {branches.map((b) => {
            const checked = values.branchSlug === b.slug
            return (
              <label key={b.id} htmlFor={`appt-branch-${b.slug}`}
                className={`cursor-pointer rounded-xl border p-4 transition-colors ${checked ? 'border-ink bg-surface ring-1 ring-ink' : 'border-line bg-surface hover:border-ink/50'}`}>
                <input id={`appt-branch-${b.slug}`} type="radio" name="branch" value={b.slug} checked={checked}
                  onChange={set('branchSlug')} className="sr-only" />
                <span className="flex items-center justify-between">
                  <span className="font-display text-xl font-light">{b.city}</span>
                  <span className={`grid h-5 w-5 place-items-center rounded-full border ${checked ? 'border-ink bg-ink text-paper' : 'border-line'}`}>
                    {checked && <Icon name="check" size={12} strokeWidth={2.4} />}
                  </span>
                </span>
                <span className="tnum mt-1 block text-sm text-ink-soft">{b.getDisplayPhone()}</span>
              </label>
            )
          })}
        </div>
        {errors.branchSlug && <p id="err-branchSlug" className="field-error" role="alert">{errors.branchSlug}</p>}
      </fieldset>

      <Field id="appt-patientName" label="Patient name" error={errors.patientName}>
        <input id="appt-patientName" data-autofocus className="field" autoComplete="name" value={values.patientName}
          onChange={set('patientName')} aria-invalid={Boolean(errors.patientName)} aria-describedby={errors.patientName ? 'err-patientName' : undefined} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="appt-phone" label="Mobile number" error={errors.phone}>
          <input id="appt-phone" type="tel" className="field tnum" autoComplete="tel" placeholder="+91 98765 43210"
            value={values.phone} onChange={set('phone')} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'err-phone' : undefined} />
        </Field>
        <Field id="appt-preferredDate" label="Preferred date" error={errors.preferredDate}>
          <input id="appt-preferredDate" type="date" min={today} className="field tnum" value={values.preferredDate}
            onChange={set('preferredDate')} aria-invalid={Boolean(errors.preferredDate)} aria-describedby={errors.preferredDate ? 'err-preferredDate' : undefined} />
        </Field>
      </div>

      <Field id="appt-serviceSlug" label="Type of visit" error={errors.serviceSlug}>
        <select id="appt-serviceSlug" className="field" value={values.serviceSlug} onChange={set('serviceSlug')}
          aria-invalid={Boolean(errors.serviceSlug)} aria-describedby={errors.serviceSlug ? 'err-serviceSlug' : undefined}>
          <option value="">Select a service…</option>
          {availableServices.map((s) => <option key={s.id} value={s.slug}>{s.title}</option>)}
        </select>
      </Field>

      <Field id="appt-notes" label="Notes (optional)" error={errors.notes}>
        <textarea id="appt-notes" rows={3} className="field" value={values.notes} onChange={set('notes')}
          aria-invalid={Boolean(errors.notes)} aria-describedby={errors.notes ? 'err-notes' : undefined} />
      </Field>

      <div className="rounded-xl bg-paper-2 p-4 text-sm text-ink-soft">
        <p><strong className="font-medium text-ink">Eye emergency?</strong> Call your branch instead of booking online:</p>
        <BranchCallLinks className="mt-2" />
        <p className="mt-2">For severe injury or sudden vision loss, call {info.emergencyNumber}.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary">Save request <Icon name="arrow" size={18} /></button>
        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </form>
  )
}

function Field({ id, label, error, children }) {
  const name = id.replace('appt-', '')
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
      {error && <p id={`err-${name}`} className="field-error" role="alert">{error}</p>}
    </div>
  )
}
