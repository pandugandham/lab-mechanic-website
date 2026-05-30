// src/hooks/useScrollReveal.js
// Custom hook for scroll-triggered section reveal animations using Intersection Observer.
// Respects prefers-reduced-motion to disable animations.
// Requirements: 11.3, 11.4, 11.5, 11.6

import { useEffect, useRef, useState } from 'react'

/**
 * Hook that uses Intersection Observer to detect when an element enters the viewport.
 * Returns a ref to attach to the element and a boolean indicating visibility.
 *
 * @param {Object} options
 * @param {number} options.threshold - Visibility threshold (0-1). Default 0.1
 * @param {string} options.rootMargin - Root margin for observer. Default '0px 0px -50px 0px'
 * @param {boolean} options.triggerOnce - Only trigger once. Default true
 * @returns {{ ref: React.RefObject, isVisible: boolean, prefersReducedMotion: boolean }}
 */
export function useScrollReveal({
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true,
} = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    // If reduced motion is preferred, show content immediately
    if (prefersReducedMotion) {
      setIsVisible(true)
      return
    }

    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce, prefersReducedMotion])

  return { ref, isVisible, prefersReducedMotion }
}

export default useScrollReveal
