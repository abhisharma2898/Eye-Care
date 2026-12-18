import { ClinicService } from '../models/ClinicService'
import { Registry } from './Registry'

export class ServiceRegistry extends Registry {
  static #instance = null

  static getInstance() {
    if (!ServiceRegistry.#instance) ServiceRegistry.#instance = new ServiceRegistry()
    return ServiceRegistry.#instance
  }

  constructor() {
    super(ClinicService)
  }

  getFeatured(limit = 6) {
    return this.getAll().filter((s) => s.featured).slice(0, limit)
  }

  getByCategory(category) {
    return this.getAll().filter((s) => s.matchesCategory(category))
  }

  /** Distinct categories in display order of first appearance. */
  getCategories() {
    return [...new Set(this.getAll().map((s) => s.category))]
  }

  /** Other services, same category first — used for "related" rails. */
  getRelated(slug, limit = 3) {
    const current = this.getBySlug(slug)
    if (!current) return []
    const others = this.getAll().filter((s) => s.slug !== slug)
    others.sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category))
    return others.slice(0, limit)
  }
}

export const serviceRegistry = ServiceRegistry.getInstance()
