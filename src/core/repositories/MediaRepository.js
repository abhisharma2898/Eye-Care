import { StorageRepository } from './StorageRepository'

const FAILURE_TTL_MS = 30 * 60 * 1000

/**
 * Remembers which photo URLs failed to load so the next page view skips straight to the
 * illustration fallback instead of waiting on a broken request again (expires after 30 min).
 */
export class MediaRepository extends StorageRepository {
  constructor() {
    super('media-failures')
  }

  markFailed(key) {
    this.save({ id: key, failedAt: Date.now() })
  }

  isRecentlyFailed(key) {
    const rec = this.getById(key)
    if (!rec) return false
    if (Date.now() - rec.failedAt > FAILURE_TTL_MS) { this.remove(key); return false }
    return true
  }

  markRecovered(key) {
    this.remove(key)
  }
}

export const mediaRepository = new MediaRepository()
