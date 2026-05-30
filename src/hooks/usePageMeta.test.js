// src/hooks/usePageMeta.test.js
// Tests for the usePageMeta hook that updates document title and meta description.
// Requirements: 12.3

import { renderHook } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { usePageMeta } from './usePageMeta'
import { PAGE_META } from '../data/seoMeta'

describe('usePageMeta', () => {
  beforeEach(() => {
    document.title = ''
    const existing = document.querySelector('meta[name="description"]')
    if (existing) existing.remove()
  })

  it('sets document.title to the provided title', () => {
    renderHook(() => usePageMeta('Test Title', 'Test description'))
    expect(document.title).toBe('Test Title')
  })

  it('sets meta description content', () => {
    renderHook(() => usePageMeta('Title', 'A test description'))
    const meta = document.querySelector('meta[name="description"]')
    expect(meta).not.toBeNull()
    expect(meta.getAttribute('content')).toBe('A test description')
  })

  it('updates meta description if one already exists', () => {
    const existing = document.createElement('meta')
    existing.setAttribute('name', 'description')
    existing.setAttribute('content', 'old description')
    document.head.appendChild(existing)

    renderHook(() => usePageMeta('Title', 'new description'))
    const meta = document.querySelector('meta[name="description"]')
    expect(meta.getAttribute('content')).toBe('new description')
  })

  it('creates meta description if none exists', () => {
    renderHook(() => usePageMeta('Title', 'created description'))
    const meta = document.querySelector('meta[name="description"]')
    expect(meta).not.toBeNull()
    expect(meta.getAttribute('content')).toBe('created description')
  })

  it('updates when title or description changes', () => {
    const { rerender } = renderHook(
      ({ title, desc }) => usePageMeta(title, desc),
      { initialProps: { title: 'First', desc: 'First desc' } }
    )
    expect(document.title).toBe('First')

    rerender({ title: 'Second', desc: 'Second desc' })
    expect(document.title).toBe('Second')
    const meta = document.querySelector('meta[name="description"]')
    expect(meta.getAttribute('content')).toBe('Second desc')
  })
})

describe('PAGE_META constraints', () => {
  Object.entries(PAGE_META).forEach(([page, { title, description }]) => {
    it(`${page} title is non-empty and <= 60 characters`, () => {
      expect(title.length).toBeGreaterThan(0)
      expect(title.length).toBeLessThanOrEqual(60)
    })

    it(`${page} description is non-empty and <= 160 characters`, () => {
      expect(description.length).toBeGreaterThan(0)
      expect(description.length).toBeLessThanOrEqual(160)
    })
  })
})
