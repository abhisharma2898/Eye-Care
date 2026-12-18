import { PageDefinition, NAV_GROUPS } from '../models/PageDefinition'
import { Registry } from './Registry'

/**
 * Single source of truth for navigation + routing.
 * Register a PageDefinition once and it appears in:
 *   <Routes>, header (+ dropdowns), mobile drawer and footer.
 */
export class RouteRegistry extends Registry {
  static #instance = null

  static getInstance() {
    if (!RouteRegistry.#instance) RouteRegistry.#instance = new RouteRegistry()
    return RouteRegistry.#instance
  }

  constructor() {
    super(PageDefinition)
  }

  /** Registry is keyed by slug; for pages that's derived from path + label. */
  getByPath(path) {
    return this.getAll().find((p) => p.path === path) ?? null
  }

  /** Pages that become <Route> elements. */
  getRoutable() {
    return this.getAll().filter((p) => p.isRoutable())
  }

  getByGroup(group) {
    return this.getAll().filter((p) => p.navGroup === group)
  }

  /** Pages shown in a dropdown / drawer section under `page`. */
  getChildren(page) {
    return page.meta.childGroup ? this.getByGroup(page.meta.childGroup) : []
  }

  /** Header items with their dropdown children resolved. */
  getHeaderTree() {
    return this.getByGroup(NAV_GROUPS.HEADER).map((page) => ({
      page,
      children: this.getChildren(page),
    }))
  }

  /** Footer columns: each non-header group becomes a column. */
  getFooterColumns() {
    return [NAV_GROUPS.SERVICES, NAV_GROUPS.PATIENT_CENTER, NAV_GROUPS.FOOTER]
      .map((group) => ({ group, pages: this.getByGroup(group) }))
      .filter((col) => col.pages.length > 0)
  }
}

export const routeRegistry = RouteRegistry.getInstance()
