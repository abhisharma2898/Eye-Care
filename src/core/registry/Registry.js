/**
 * Generic, ordered, slug-addressable collection. Concrete registries
 * (services, doctors, routes) extend it and add domain queries.
 */
export class Registry {
  /** @param {Function} ModelClass  class used to hydrate plain configs */
  constructor(ModelClass) {
    this.ModelClass = ModelClass
    this._items = new Map()
  }

  /** Accepts a model instance or a plain config object. Returns the stored instance. */
  register(itemOrConfig) {
    const item = itemOrConfig instanceof this.ModelClass ? itemOrConfig : new this.ModelClass(itemOrConfig)
    this._items.set(item.slug, item)
    return item
  }

  registerMany(list) {
    return list.map((entry) => this.register(entry))
  }

  unregister(slug) {
    return this._items.delete(slug)
  }

  has(slug) {
    return this._items.has(slug)
  }

  getBySlug(slug) {
    return this._items.get(slug) ?? null
  }

  getById(id) {
    return this.getAll({ activeOnly: false }).find((i) => i.id === id) ?? null
  }

  /** Items sorted by `order` (stable), active only unless told otherwise. */
  getAll({ activeOnly = true } = {}) {
    const items = [...this._items.values()]
    const filtered = activeOnly ? items.filter((i) => i.isActive) : items
    return filtered.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  }

  get size() {
    return this._items.size
  }
}
