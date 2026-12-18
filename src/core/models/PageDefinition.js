import { BaseEntity } from './BaseEntity'

export const NAV_GROUPS = Object.freeze({
  HEADER: 'header',
  SERVICES: 'services',
  PATIENT_CENTER: 'patient-center',
  FOOTER: 'footer',
})

/**
 * One navigable (and usually routable) page.
 *
 * meta options:
 *  - order        number    sort position inside its navGroup
 *  - childGroup   string    nav group rendered as this item's dropdown / drawer section
 *  - linkOnly     boolean   shown in navigation but NOT mounted as a <Route>
 *  - title / description    document metadata
 */
export class PageDefinition extends BaseEntity {
  constructor({ path, label, navGroup = null, component = null, meta = {}, ...base } = {}) {
    super({ ...base, slug: base.slug ?? BaseEntity.slugify(`${navGroup ?? 'hidden'}-${path}-${label}`) })
    if (!path) throw new Error('PageDefinition requires a path')
    if (navGroup !== null && !Object.values(NAV_GROUPS).includes(navGroup)) {
      throw new Error(`PageDefinition "${label}": unknown navGroup "${navGroup}"`)
    }
    this.path = path
    this.label = label
    this.navGroup = navGroup
    this.component = component
    this.meta = { order: 100, ...meta }
  }

  isRoutable() {
    return Boolean(this.component) && !this.meta.linkOnly
  }

  isInNav() {
    return this.navGroup !== null
  }

  /** Path without query string (what react-router matches on). */
  getPathname() {
    return this.path.split('?')[0]
  }

  // Components can't be serialized — persist everything else.
  toJSON() {
    const { component: _component, ...rest } = this
    return rest
  }
}
