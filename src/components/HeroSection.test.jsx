import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import HeroSection from './HeroSection'

function renderWithRouter(ui) {
  return render(<BrowserRouter>{ui}</BrowserRouter>)
}

describe('HeroSection', () => {
  it('renders the heading text', () => {
    renderWithRouter(<HeroSection />)
    expect(
      screen.getByRole('heading', {
        name: /Reliable Laboratory Equipment Repair & Maintenance Services/i,
      })
    ).toBeInTheDocument()
  })

  it('renders the subtitle text', () => {
    renderWithRouter(<HeroSection />)
    expect(
      screen.getByText(
        /Experienced Lab Mechanic providing trusted repair, servicing, maintenance, and troubleshooting support for laboratory and pharmacy equipment/i
      )
    ).toBeInTheDocument()
  })

  it('renders "View Services" button linking to /services', () => {
    renderWithRouter(<HeroSection />)
    const link = screen.getByRole('link', { name: /View Services/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/services')
  })

  it('renders "Contact Now" button linking to /contact', () => {
    renderWithRouter(<HeroSection />)
    const link = screen.getByRole('link', { name: /Contact Now/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/contact')
  })

  it('renders "WhatsApp Support" button linking to wa.me with business number', () => {
    renderWithRouter(<HeroSection />)
    const link = screen.getByRole('link', { name: /WhatsApp Support/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', 'https://wa.me/919246491107')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('has a semi-transparent overlay for contrast', () => {
    const { container } = renderWithRouter(<HeroSection />)
    // Uses gradient overlay for classic styling
    const overlay = container.querySelector('[class*="bg-gradient-to-b"]')
    expect(overlay).toBeInTheDocument()
  })

  it('applies full viewport height on md screens', () => {
    const { container } = renderWithRouter(<HeroSection />)
    const section = container.querySelector('section')
    expect(section.className).toContain('md:h-screen')
  })
})
