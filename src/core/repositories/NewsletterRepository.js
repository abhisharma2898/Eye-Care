import { StorageRepository } from './StorageRepository'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Newsletter sign-ups, stored locally only (no backend). One record per email address. */
export class NewsletterRepository extends StorageRepository {
  constructor() {
    super('newsletter')
  }

  static isValidEmail(email) {
    return EMAIL_RE.test(String(email).trim())
  }

  /** @returns {{ ok: boolean, duplicate?: boolean, error?: string }} */
  subscribe(email) {
    const clean = String(email).trim().toLowerCase()
    if (!NewsletterRepository.isValidEmail(clean)) return { ok: false, error: 'Please enter a valid email address.' }
    if (this.getById(clean)) return { ok: true, duplicate: true }
    this.save({ id: clean, email: clean, subscribedAt: new Date().toISOString() })
    return { ok: true }
  }
}

export const newsletterRepository = new NewsletterRepository()
