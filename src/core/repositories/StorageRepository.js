const NAMESPACE = 'bhardwaj-eye-care:v1'

// If localStorage is blocked (private mode, quota, SSR) we degrade to memory.
const memoryFallback = new Map()

function getStore() {
  try {
    const probe = '__probe__'
    window.localStorage.setItem(probe, '1')
    window.localStorage.removeItem(probe)
    return window.localStorage
  } catch {
    return null
  }
}

/**
 * Generic localStorage CRUD for a collection of records that have an `id`.
 * - Keys are namespaced: `bhardwaj-eye-care:v1:<collection>`
 * - JSON parsing never throws; corrupt data is treated as empty.
 * - Optional `ModelClass` (with static `fromJSON`) hydrates records into instances.
 * - `subscribe()` lets hooks re-render on any write (including other tabs).
 */
export class StorageRepository {
  constructor(collection, ModelClass = null) {
    this.collection = collection
    this.ModelClass = ModelClass
    this.key = `${NAMESPACE}:${collection}`
    this._listeners = new Set()
    this._onStorage = (e) => { if (e.key === this.key) this._emit() }
  }

  // ---- low level -------------------------------------------------------
  _read() {
    const store = getStore()
    const raw = store ? store.getItem(this.key) : memoryFallback.get(this.key)
    if (!raw) return []
    try {
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }

  _write(records) {
    const raw = JSON.stringify(records)
    const store = getStore()
    try {
      if (store) store.setItem(this.key, raw)
      else memoryFallback.set(this.key, raw)
    } catch {
      memoryFallback.set(this.key, raw) // quota exceeded
    }
    this._emit()
  }

  _hydrate(record) {
    return this.ModelClass?.fromJSON ? this.ModelClass.fromJSON(record) : record
  }

  // ---- CRUD ------------------------------------------------------------
  getAll() {
    return this._read().map((r) => this._hydrate(r))
  }

  getById(id) {
    const found = this._read().find((r) => r.id === id)
    return found ? this._hydrate(found) : null
  }

  /** Insert or update (matched by id). Returns the saved item. */
  save(item) {
    const record = typeof item?.toJSON === 'function' ? item.toJSON() : { ...item }
    const records = this._read()
    const idx = records.findIndex((r) => r.id === record.id)
    if (idx >= 0) records[idx] = record
    else records.push(record)
    this._write(records)
    return this._hydrate(record)
  }

  remove(id) {
    const records = this._read()
    const next = records.filter((r) => r.id !== id)
    if (next.length === records.length) return false
    this._write(next)
    return true
  }

  clear() {
    const store = getStore()
    if (store) store.removeItem(this.key)
    else memoryFallback.delete(this.key)
    this._emit()
  }

  // ---- change notifications -------------------------------------------
  subscribe(listener) {
    if (this._listeners.size === 0) window.addEventListener('storage', this._onStorage)
    this._listeners.add(listener)
    return () => {
      this._listeners.delete(listener)
      if (this._listeners.size === 0) window.removeEventListener('storage', this._onStorage)
    }
  }

  _emit() {
    this._listeners.forEach((fn) => fn())
  }
}
