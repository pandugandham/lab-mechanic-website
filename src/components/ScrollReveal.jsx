// src/components/ScrollReveal.jsx
// Reusable wrapper component for scroll-triggered reveal animations.
// Uses Intersection Observer via useScrollReveal hook.
// Animation duration: 400ms (within the 1s max limit).
// Respects prefers-reduced-motion.
// Requirements: 11.4, 11.5, 11.6

import { useScrollReveal } from '../hooks/useScrollReveal'

/**
 * ScrollReveal wraps children with a fade-in-up animation triggered on scroll.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Content to reveal
 * @param {string} props.className - Additional CSS classes
 * @param {'fade-up' | 'fade-in' | 'fade-left' | 'fade-right'} props.animation - Animation type
 * @param {number} props.delay - Delay in ms before animation starts (max 600ms to stay under 1s total)
 * @param {number} props.threshold - Intersection threshold (0-1)
 * @param {string} props.as - HTML element to render as (default: 'div')
 */
function ScrollReveal({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
  threshold = 0.1,
  as: Component = 'div',
}) {
  const { ref, isVisible, prefersReducedMotion } = useScrollReveal({ threshold })

  // If reduced motion is preferred, render without animation styles
  if (prefersReducedMotion) {
    return (
      <Component ref={ref} className={className}>
        {children}
      </Component>
    )
  }

  const baseStyles = {
    transitionProperty: 'opacity, transform',
    transitionDuration: '400ms',
    transitionTimingFunction: 'ease-out',
    transitionDelay: `${delay}ms`,
  }

  const hiddenStyles = {
    'fade-up': { opacity: 0, transform: 'translateY(20px)' },
    'fade-in': { opacity: 0, transform: 'none' },
    'fade-left': { opacity: 0, transform: 'translateX(-20px)' },
    'fade-right': { opacity: 0, transform: 'translateX(20px)' },
  }

  const visibleStyles = {
    opacity: 1,
    transform: 'none',
  }

  const animationStyles = isVisible
    ? { ...baseStyles, ...visibleStyles }
    : { ...baseStyles, ...hiddenStyles[animation] }

  return (
    <Component ref={ref} className={className} style={animationStyles}>
      {children}
    </Component>
  )
}

export default ScrollReveal
