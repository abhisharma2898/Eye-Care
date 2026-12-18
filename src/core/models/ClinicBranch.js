import { BaseEntity } from './BaseEntity'

/**
 * One physical clinic location.
 *
 * `hours` uses `{ day, dayIndex, open: "HH:MM" | null, close }` rows (dayIndex = Date#getDay()).
 * While `hoursConfirmed` is false the UI shows a "to be confirmed" notice instead of times.
 */
export class ClinicBranch extends BaseEntity {
  constructor({
    city,
    address,
    landmark = '',
    region = '',
    postal = '',
    phone = '',
    hours = [],
    hoursConfirmed = false,
    order = 0,
    ...base
  } = {}) {
    super({ ...base, slug: base.slug ?? BaseEntity.slugify(city) })
    this.city = city
    this.address = address
    this.landmark = landmark
    this.region = region
    this.postal = postal
    this.phone = phone
    this.hours = hours
    this.hoursConfirmed = hoursConfirmed
    this.order = order
  }

  /** "tel:+917378183575" — digits and a leading + only. */
  getTelHref() {
    const cleaned = this.phone.replace(/[^\d+]/g, '')
    return `tel:${cleaned}`
  }

  /** "+91 73781 83575" for Indian numbers; otherwise the phone as entered. */
  getDisplayPhone() {
    const m = this.phone.replace(/[^\d+]/g, '').match(/^\+91(\d{5})(\d{5})$/)
    return m ? `+91 ${m[1]} ${m[2]}` : this.phone
  }

  getFullAddress() {
    return [this.address, this.postal && `${this.postal}`].filter(Boolean).join(' – ')
  }

  getMapsUrl() {
    const q = [this.address, this.region, this.postal].filter(Boolean).join(', ')
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  }
}
