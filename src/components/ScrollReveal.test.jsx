// src/components/ScrollReveal.test.jsx
// Tests for ScrollReveal component and useScrollReveal hook
// Requirements: 11.3, 11.4, 11.5, 11.6

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import ScrollReveal from './ScrollReveal'

// Mock IntersectionObserver
let observerCallback
let observerInstance

class MockIntersectionObserver {
  constructor(callback) {
    observerCallback = callback
    observerInstance = this
  }
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}

describe('ScrollReveal', () => {
  let matchMediaMock

  beforeEach(() => {
    global.IntersectionObserver = MockIntersectionObserver
    // Default: no reduced motion preference
    matchMediaMock = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })
    global.matchMedia = matchMediaMock
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders children content', () => {
    render(
      <ScrollReveal>
        <p>Test content</p>
      </ScrollReveal>
    )
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('starts with hidden styles (opacity 0) before intersection', () => {
    const { container } = render(
      <ScrollReveal>
        <p>Hidden initially</p>
      </ScrollReveal>
    )
    const wrapper = container.firstChild
    expect(wrapper.style.opacity).toBe('0')
  })

  it('reveals content with opacity 1 after intersection', () => {
    const { container } = render(
      <ScrollReveal>
        <p>Revealed content</p>
      </ScrollReveal>
    )

    // Simulate intersection
    act(() => {
      observerCallback([{ isIntersecting: true }])
    })

    const wrapper = container.firstChild
    expect(wrapper.style.opacity).toBe('1')
  })

  it('uses 400ms transition duration for animations', () => {
    const { container } = render(
      <ScrollReveal>
        <p>Animated content</p>
      </ScrollReveal>
    )
    const wrapper = container.firstChild
    expect(wrapper.style.transitionDuration).toBe('400ms')
  })

  it('does not exceed 1 second animation duration', () => {
    const { container } = render(
      <ScrollReveal delay={600}>
        <p>Delayed content</p>
      </ScrollReveal>
    )
    const wrapper = container.firstChild
    // 400ms duration + 600ms delay = 1000ms total, which is the max
    const duration = parseInt(wrapper.style.transitionDuration)
    const delay = parseInt(wrapper.style.transitionDelay)
    expect(duration + delay).toBeLessThanOrEqual(1000)
  })

  it('respects prefers-reduced-motion by showing content immediately', () => {
    // Override matchMedia to report reduced motion
    global.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })

    const { container } = render(
      <ScrollReveal>
        <p>No animation content</p>
      </ScrollReveal>
    )

    const wrapper = container.firstChild
    // When reduced motion is preferred, no inline animation styles should be applied
    expect(wrapper.style.opacity).toBe('')
    expect(wrapper.style.transform).toBe('')
    expect(wrapper.style.transitionDuration).toBe('')
  })

  it('renders with custom element via "as" prop', () => {
    const { container } = render(
      <ScrollReveal as="section">
        <p>Section content</p>
      </ScrollReveal>
    )
    expect(container.firstChild.tagName).toBe('SECTION')
  })

  it('applies additional className', () => {
    const { container } = render(
      <ScrollReveal className="custom-class">
        <p>Styled content</p>
      </ScrollReveal>
    )
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('applies fade-up animation by default (translateY)', () => {
    const { container } = render(
      <ScrollReveal>
        <p>Fade up content</p>
      </ScrollReveal>
    )
    const wrapper = container.firstChild
    expect(wrapper.style.transform).toBe('translateY(20px)')
  })

  it('applies fade-left animation when specified', () => {
    const { container } = render(
      <ScrollReveal animation="fade-left">
        <p>Fade left content</p>
      </ScrollReveal>
    )
    const wrapper = container.firstChild
    expect(wrapper.style.transform).toBe('translateX(-20px)')
  })

  it('applies fade-right animation when specified', () => {
    const { container } = render(
      <ScrollReveal animation="fade-right">
        <p>Fade right content</p>
      </ScrollReveal>
    )
    const wrapper = container.firstChild
    expect(wrapper.style.transform).toBe('translateX(20px)')
  })

  it('unobserves element after intersection when triggerOnce is default', () => {
    render(
      <ScrollReveal>
        <p>Once content</p>
      </ScrollReveal>
    )

    act(() => {
      observerCallback([{ isIntersecting: true }])
    })

    expect(observerInstance.unobserve).toHaveBeenCalled()
  })
})
