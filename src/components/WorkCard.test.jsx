import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import WorkCard from './WorkCard'

const sampleProps = {
  id: 'portfolio-001',
  equipmentName: 'Olympus CX23 Binocular Microscope',
  category: 'Microscope',
  problemIdentified: 'Blurry image at high magnification',
  repairWorkDone: 'Cleaned all objective lenses with lens tissue',
  finalStatus: 'Completed Successfully',
  beforeImage: '/assets/images/placeholder-before.webp',
  afterImage: '/assets/images/placeholder-after.webp',
  onClick: () => {},
}

describe('WorkCard', () => {
  it('renders equipment name', () => {
    render(<WorkCard {...sampleProps} />)
    expect(screen.getByText(sampleProps.equipmentName)).toBeInTheDocument()
  })

  it('renders problem identified', () => {
    render(<WorkCard {...sampleProps} />)
    expect(screen.getByText(sampleProps.problemIdentified)).toBeInTheDocument()
  })

  it('renders repair work done', () => {
    render(<WorkCard {...sampleProps} />)
    expect(screen.getByText(sampleProps.repairWorkDone)).toBeInTheDocument()
  })

  it('renders final status', () => {
    render(<WorkCard {...sampleProps} />)
    expect(screen.getByText(sampleProps.finalStatus)).toBeInTheDocument()
  })

  it('renders category badge', () => {
    render(<WorkCard {...sampleProps} />)
    expect(screen.getByText(sampleProps.category)).toBeInTheDocument()
  })

  it('renders equipment image with alt text', () => {
    render(<WorkCard {...sampleProps} />)
    const img = screen.getByAltText(`${sampleProps.equipmentName} - laboratory equipment`)
    expect(img).toBeInTheDocument()
  })

  it('shows placeholder icon when no image provided', () => {
    const propsWithoutImages = { ...sampleProps, beforeImage: '', afterImage: '', image: '' }
    const { container } = render(<WorkCard {...propsWithoutImages} />)
    const placeholderSvgs = container.querySelectorAll('svg[aria-hidden="true"]')
    expect(placeholderSvgs.length).toBe(1)
  })

  it('calls onClick when card is clicked', () => {
    const handleClick = vi.fn()
    render(<WorkCard {...sampleProps} onClick={handleClick} />)
    const card = screen.getByRole('button')
    fireEvent.click(card)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('calls onClick on Enter key press', () => {
    const handleClick = vi.fn()
    render(<WorkCard {...sampleProps} onClick={handleClick} />)
    const card = screen.getByRole('button')
    fireEvent.keyDown(card, { key: 'Enter' })
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('calls onClick on Space key press', () => {
    const handleClick = vi.fn()
    render(<WorkCard {...sampleProps} onClick={handleClick} />)
    const card = screen.getByRole('button')
    fireEvent.keyDown(card, { key: ' ' })
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('has accessible label with equipment name', () => {
    render(<WorkCard {...sampleProps} />)
    const card = screen.getByRole('button')
    expect(card).toHaveAttribute('aria-label', `View details for ${sampleProps.equipmentName}`)
  })

  it('applies 200ms hover transition duration', () => {
    const { container } = render(<WorkCard {...sampleProps} />)
    const card = container.querySelector('article')
    expect(card.className).toContain('duration-200')
  })
})
