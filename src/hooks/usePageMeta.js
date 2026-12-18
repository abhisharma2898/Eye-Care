import { useEffect } from 'react'

const BASE_TITLE = 'Bhardwaj Eye Care'

/** Sets document title + description for the current page. */
export function usePageMeta(title, description) {
  useEffect(() => {
    // Titles that already carry the brand (e.g. seoMeta.title) are used as-is.
    document.title = !title ? BASE_TITLE : title.includes(BASE_TITLE) ? title : `${title} | ${BASE_TITLE}`
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.name = 'description'
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
}
