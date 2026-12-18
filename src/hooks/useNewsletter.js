import { useCallback } from 'react'
import { newsletterRepository } from '../core/repositories/NewsletterRepository'

export function useNewsletter() {
  return { subscribe: useCallback((email) => newsletterRepository.subscribe(email), []) }
}
