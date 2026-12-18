/**
 * Root of every domain model. Gives each entity a stable identity,
 * a URL-safe slug, a creation stamp, an active flag and round-trippable
 * serialization so repositories can persist any subclass.
 */
export class BaseEntity {
  constructor({ id, slug, createdAt, isActive = true } = {}) {
    this.id = id ?? BaseEntity.generateId()
    this.slug = slug ?? this.id
    this.createdAt = createdAt ? new Date(createdAt).toISOString() : new Date().toISOString()
    this.isActive = Boolean(isActive)
  }

  static generateId() {
    return (
      globalThis.crypto?.randomUUID?.() ??
      `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
    )
  }

  static slugify(text = '') {
    return String(text)
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }

  activate() { this.isActive = true; return this }
  deactivate() { this.isActive = false; return this }

  /** Plain-object snapshot (also what JSON.stringify uses). */
  toJSON() {
    return { ...this }
  }

  serialize() {
    return JSON.stringify(this)
  }

  /** Rebuild an instance of the calling class from a plain object or JSON string. */
  static fromJSON(data) {
    const obj = typeof data === 'string' ? JSON.parse(data) : data
    return new this(obj)
  }
}
