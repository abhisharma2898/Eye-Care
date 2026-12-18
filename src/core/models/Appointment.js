import { BaseEntity } from './BaseEntity'
import { toDateInputValue } from '../../lib/format'

export const APPOINTMENT_STATUS = Object.freeze({
  REQUESTED: 'requested',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
})

export class Appointment extends BaseEntity {
  constructor({
    patientName = '',
    phone = '',
    serviceSlug = '',
    branchSlug = '',
    preferredDate = '',
    notes = '',
    status = APPOINTMENT_STATUS.REQUESTED,
    ...base
  } = {}) {
    super(base)
    this.patientName = String(patientName).trim()
    this.phone = String(phone).trim()
    this.serviceSlug = serviceSlug
    this.branchSlug = branchSlug
    this.preferredDate = preferredDate
    this.notes = String(notes).trim()
    this.status = status
  }

  /**
   * Field-level validation. Returns `{ field: message }` — empty object means valid.
   * @param {{ validServiceSlugs?: string[], validBranchSlugs?: string[], today?: string }} [ctx]
   */
  validate({ validServiceSlugs, validBranchSlugs, today = toDateInputValue() } = {}) {
    const errors = {}

    if (this.patientName.length < 2) errors.patientName = 'Please enter the patient’s full name.'
    else if (this.patientName.length > 80) errors.patientName = 'Name is too long.'

    const digits = this.phone.replace(/\D/g, '')
    if (!this.phone) errors.phone = 'A phone number helps us confirm your visit.'
    else if (!/^[\d\s().+-]+$/.test(this.phone) || digits.length < 10 || digits.length > 15)
      errors.phone = 'Enter a valid phone number (at least 10 digits).'

    if (!this.serviceSlug) errors.serviceSlug = 'Choose the type of visit.'
    else if (validServiceSlugs && !validServiceSlugs.includes(this.serviceSlug))
      errors.serviceSlug = 'That service is not available.'

    if (!this.branchSlug) errors.branchSlug = 'Choose a branch.'
    else if (validBranchSlugs && !validBranchSlugs.includes(this.branchSlug))
      errors.branchSlug = 'That branch is not available.'

    if (!this.preferredDate) errors.preferredDate = 'Pick a preferred date.'
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(this.preferredDate)) errors.preferredDate = 'Use a valid date.'
    else if (this.preferredDate < today) errors.preferredDate = 'Please choose today or a future date.'

    if (this.notes.length > 500) errors.notes = 'Notes are limited to 500 characters.'

    return errors
  }

  isValid(ctx) {
    return Object.keys(this.validate(ctx)).length === 0
  }

  cancel() {
    this.status = APPOINTMENT_STATUS.CANCELLED
    return this
  }
}
