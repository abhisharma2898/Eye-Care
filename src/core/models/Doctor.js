import { BaseEntity } from './BaseEntity'

export class Doctor extends BaseEntity {
  /**
   * @param {object} p
   * @param {string} p.name
   * @param {string} [p.honorific]     "Dr." for physicians, '' for opticians etc.
   * @param {string} p.credentials     e.g. "OD, FAAO"
   * @param {string} [p.role]
   * @param {string[]} p.specialties
   * @param {string} p.bio
   * @param {string|null} [p.portraitUrl]
   * @param {{days:string[], note?:string}} [p.availability]
   */
  constructor({
    name,
    honorific = 'Dr.',
    credentials = '',
    role = '',
    specialties = [],
    bio = '',
    education = [],
    portraitUrl = null,
    availability = { days: [], note: '' },
    order = 0,
    ...base
  } = {}) {
    super({ ...base, slug: base.slug ?? BaseEntity.slugify(name) })
    this.name = name
    this.honorific = honorific
    this.credentials = credentials
    this.role = role
    this.specialties = specialties
    this.bio = bio
    this.education = education
    this.portraitUrl = portraitUrl
    this.availability = availability
    this.order = order
  }

  /** "Dr. Maya Okafor, OD, FAAO" */
  getFormattedTitle() {
    const prefix = this.honorific ? `${this.honorific} ` : ''
    const suffix = this.credentials ? `, ${this.credentials}` : ''
    return `${prefix}${this.name}${suffix}`
  }

  getInitials() {
    return this.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('')
  }

  isAvailableOn(day) {
    return this.availability.days.includes(day)
  }
}
