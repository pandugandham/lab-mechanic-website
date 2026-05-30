// src/hooks/usePageMeta.js
// Custom hook to update document.title and meta description on route change.
// Ensures each page has SEO-friendly meta tags with proper length constraints.
// Requirements: 12.3

import { useEffect } from 'react'

/**
 * Updates the document title and meta description for the current page.
 * @param {string} title - Page title (should be <= 60 characters)
 * @param {string} description - Meta description (should be <= 160 characters)
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    // Update document title
    document.title = title

    // Update or create meta description tag
    let metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    } else {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      metaDescription.setAttribute('content', description)
      document.head.appendChild(metaDescription)
    }
  }, [title, description])
}

export default usePageMeta
