// src/components/ContactForm.test.jsx
// Unit tests for ContactForm component
// Requirements: 6.2, 6.3, 6.4, 6.5, 6.6

import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import ContactForm from './ContactForm'

describe('ContactForm', () => {
  it('renders all form fields', () => {
    render(<ContactForm />)

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/equipment type/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/problem description/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submit inquiry/i })).toBeInTheDocument()
  })

  it('displays equipment categories in dropdown', () => {
    render(<ContactForm />)

    const select = screen.getByLabelText(/equipment type/i)
    expect(select).toBeInTheDocument()
    expect(screen.getByText('Microscope')).toBeInTheDocument()
    expect(screen.getByText('Hot Air Oven')).toBeInTheDocument()
    expect(screen.getByText('Water Bath')).toBeInTheDocument()
  })

  it('shows validation errors when submitting empty form', async () => {
    render(<ContactForm />)

    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))

    expect(screen.getByText('Name is required')).toBeInTheDocument()
    expect(screen.getByText('Phone number is required')).toBeInTheDocument()
    expect(screen.getByText('Please select an equipment type')).toBeInTheDocument()
    expect(screen.getByText('Please describe the problem')).toBeInTheDocument()
  })

  it('shows error when name is less than 2 characters', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText(/name/i), 'A')
    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))

    expect(screen.getByText('Name must be at least 2 characters')).toBeInTheDocument()
  })

  it('shows error for invalid phone number', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText(/phone number/i), '1234567890')
    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))

    expect(screen.getByText('Please enter a valid 10-digit mobile number')).toBeInTheDocument()
  })

  it('shows error when description exceeds 500 characters', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    const longText = 'a'.repeat(501)
    await user.type(screen.getByLabelText(/name/i), 'John')
    await user.type(screen.getByLabelText(/phone number/i), '9876543210')
    await user.selectOptions(screen.getByLabelText(/equipment type/i), 'Microscope')

    // Use fireEvent for long text to avoid timeout
    fireEvent.change(screen.getByLabelText(/problem description/i), {
      target: { value: longText },
    })
    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))

    expect(screen.getByText('Description must be 500 characters or fewer')).toBeInTheDocument()
  })

  it('displays character counter for problem description', () => {
    render(<ContactForm />)

    expect(screen.getByText('0/500')).toBeInTheDocument()
  })

  it('updates character counter as user types', async () => {
    render(<ContactForm />)

    fireEvent.change(screen.getByLabelText(/problem description/i), {
      target: { value: 'Hello' },
    })

    expect(screen.getByText('5/500')).toBeInTheDocument()
  })

  it('shows success message on valid submission', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText(/name/i), 'John Doe')
    await user.type(screen.getByLabelText(/phone number/i), '9876543210')
    await user.selectOptions(screen.getByLabelText(/equipment type/i), 'Microscope')
    await user.type(screen.getByLabelText(/problem description/i), 'Lens is foggy')

    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))

    expect(screen.getByText('Inquiry Submitted Successfully')).toBeInTheDocument()
  })

  it('clears form after valid submission and allows new submission', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText(/name/i), 'John Doe')
    await user.type(screen.getByLabelText(/phone number/i), '9876543210')
    await user.selectOptions(screen.getByLabelText(/equipment type/i), 'Microscope')
    await user.type(screen.getByLabelText(/problem description/i), 'Lens is foggy')

    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))

    // Click "Submit Another Inquiry" to go back to form
    fireEvent.click(screen.getByRole('button', { name: /submit another inquiry/i }))

    // Form should be cleared
    expect(screen.getByLabelText(/name/i)).toHaveValue('')
    expect(screen.getByLabelText(/phone number/i)).toHaveValue('')
    expect(screen.getByLabelText(/equipment type/i)).toHaveValue('')
    expect(screen.getByLabelText(/problem description/i)).toHaveValue('')
  })

  it('uses aria-describedby for error association', async () => {
    render(<ContactForm />)

    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))

    const nameInput = screen.getByLabelText(/name/i)
    expect(nameInput).toHaveAttribute('aria-describedby', 'name-error')
    expect(nameInput).toHaveAttribute('aria-invalid', 'true')
  })

  it('uses role="alert" on error messages', async () => {
    render(<ContactForm />)

    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))

    const alerts = screen.getAllByRole('alert')
    expect(alerts.length).toBeGreaterThanOrEqual(4)
  })

  it('clears field error when user starts typing', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }))
    expect(screen.getByText('Name is required')).toBeInTheDocument()

    await user.type(screen.getByLabelText(/name/i), 'J')
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument()
  })
})
