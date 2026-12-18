import { BaseEntity } from './BaseEntity'

/**
 * A remote photograph (Pexels / Unsplash) plus how to frame it and what to show if it can't load.
 * Add photos in src/data/mediaConfig.js — components refer to them by `key`.
 */
export class MediaAsset extends BaseEntity {
  constructor({ key, provider = 'pexels', photoId, alt = '', focal = '50% 50%', fallbackArt = 'eye', ratio = null, ...base } = {}) {
    super({ ...base, slug: key })
    this.key = key
    this.provider = provider
    this.photoId = photoId
    this.alt = alt
    this.focal = focal // CSS object-position
    this.fallbackArt = fallbackArt // key understood by ui/Art (illustration shown on failure)
    this.ratio = ratio
  }

  /** CDN URL for a given pixel width. */
  getUrl(width = 800) {
    if (this.provider === 'unsplash') return `https://images.unsplash.com/${this.photoId}?auto=format&fit=crop&q=75&w=${width}`
    return `https://images.pexels.com/photos/${this.photoId}/pexels-photo-${this.photoId}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
  }

  getSrcSet(widths = [480, 800, 1200, 1600]) {
    return widths.map((w) => `${this.getUrl(w)} ${w}w`).join(', ')
  }

  /** Public photo page (license + photographer). */
  get pageUrl() {
    return this.provider === 'unsplash' ? `https://unsplash.com/photos/${this.photoId}` : `https://www.pexels.com/photo/${this.photoId}/`
  }
}
