import { MediaAsset } from '../models/MediaAsset'
import { Registry } from './Registry'

export class MediaRegistry extends Registry {
  static #instance = null

  static getInstance() {
    if (!MediaRegistry.#instance) MediaRegistry.#instance = new MediaRegistry()
    return MediaRegistry.#instance
  }

  constructor() {
    super(MediaAsset)
  }

  getByKey(key) {
    return this.getBySlug(key)
  }
}

export const mediaRegistry = MediaRegistry.getInstance()
