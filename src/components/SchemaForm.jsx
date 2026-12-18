import { useState } from 'react'
import { usePatientDraft } from '../hooks/usePatientDraft'
import { formatDateTime } from '../lib/format'
import Icon from './ui/Icon'

/**
 * Renders any form defined in data/patientCenter.js and persists it through
 * PatientDraftRepository (via usePatientDraft). New form = new schema object.
 */
export default function SchemaForm({ schema, allowComplete = true, completeLabel = 'Mark complete' }) {
  const { draft, saveDraft, complete, clear } = usePatientDraft(schema.key)
  const [values, setValues] = useState(() => draft?.data ?? {})
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
    setMessage('')
  }

  const onSave = () => { saveDraft(values); setMessage('Draft saved on this device.') }

  const onComplete = () => {
    const missing = {}
    schema.fields.forEach((f) => { if (f.required && !String(values[f.name] ?? '').trim()) missing[f.name] = 'Required' })
    setErrors(missing)
    if (Object.keys(missing).length) {
      setMessage('Please fill the required fields.')
      document.getElementById(`${schema.key}-${Object.keys(missing)[0]}`)?.focus()
      return
    }
    complete(values)
    setMessage('Marked complete — we’ll have it ready for your visit.')
  }

  const onClear = () => { clear(); setValues({}); setErrors({}); setMessage('Draft cleared.') }

  return (
    <form onSubmit={(e) => e.preventDefault()} noValidate className="grid gap-5 sm:grid-cols-2">
      {schema.fields.map((f) => {
        const id = `${schema.key}-${f.name}`
        const common = {
          id, value: values[f.name] ?? '', onChange: set(f.name), className: 'field',
          'aria-invalid': Boolean(errors[f.name]), 'aria-describedby': errors[f.name] ? `${id}-err` : undefined,
        }
        return (
          <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
            <label htmlFor={id} className="field-label">{f.label}{f.required && <span className="text-clay"> *</span>}</label>
            {f.type === 'textarea' ? <textarea rows={3} placeholder={f.placeholder} {...common} />
              : f.type === 'select' ? (
                <select {...common}>
                  <option value="">Select…</option>
                  {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : <input type={f.type} placeholder={f.placeholder} min={f.min} max={f.max} {...common} />}
            {errors[f.name] && <p id={`${id}-err`} className="field-error" role="alert">{errors[f.name]}</p>}
          </div>
        )
      })}

      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="button" className="btn btn-primary btn-sm" onClick={onSave}>Save draft</button>
        {allowComplete && <button type="button" className="btn btn-ghost btn-sm" onClick={onComplete}><Icon name="check" size={16} /> {completeLabel}</button>}
        {draft && <button type="button" className="btn btn-sm border-transparent text-ink-soft underline" onClick={onClear}>Clear</button>}
        <p className="text-sm text-ink-soft" role="status" aria-live="polite">
          {message || (draft ? `Last saved ${formatDateTime(draft.updatedAt)}` : '')}
        </p>
      </div>
    </form>
  )
}
