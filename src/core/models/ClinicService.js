import { BaseEntity } from './BaseEntity'

export class ClinicService extends BaseEntity {
  /**
   * @param {object} p
   * @param {string} p.title
   * @param {string} p.category           e.g. 'exams' | 'medical' | 'optical' | 'specialty'
   * @param {string} p.shortSummary
   * @param {{overview:string, whatToExpect?:string[], idealFor?:string[], preparation?:string[]}} p.clinicalDetails
   * @param {string} p.duration           human readable, e.g. "45–60 min"
   * @param {string} p.iconKey            key understood by <Icon />
   * @param {{title?:string, description?:string}} p.seoMeta
   * @param {number} [p.order]
   */
  constructor({
    title,
    category,
    shortSummary,
    clinicalDetails = {},
    duration = '',
    iconKey = 'eye',
    seoMeta = {},
    order = 0,
    branchSlugs = [],
    featured = false,
    ...base
  } = {}) {
    super({ ...base, slug: base.slug ?? BaseEntity.slugify(title) })
    this.title = title
    this.category = category
    this.shortSummary = shortSummary
    this.clinicalDetails = {
      overview: '',
      whatToExpect: [],
      idealFor: [],
      preparation: [],
      ...clinicalDetails,
    }
    this.duration = duration
    this.iconKey = iconKey
    this.seoMeta = {
      title: `${title} | Bhardwaj Eye Care`,
      description: shortSummary,
      ...seoMeta,
    }
    this.order = order
    /** Branch slugs offering this service. Empty = offered at every branch. */
    this.branchSlugs = branchSlugs
    /** Shown in the home-page services grid (ordered by `order`). */
    this.featured = featured
    /** Key of this service's photo in data/mediaConfig.js. */
    this.mediaKey = `service-${this.slug}`
  }

  isOfferedAt(branchSlug) {
    return this.branchSlugs.length === 0 || this.branchSlugs.includes(branchSlug)
  }

  getRoute() {
    return `/services/${this.slug}`
  }

  matchesCategory(cat) {
    return !cat || cat === 'all' || this.category === cat
  }
}
