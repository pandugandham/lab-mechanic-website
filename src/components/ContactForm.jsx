// src/components/ContactForm.jsx
// Contact inquiry form with validation for name, phone, equipment type, and problem description
// Requirements: 6.2, 6.3, 6.4, 6.5, 6.6

import { useState } from 'react'
import { equipmentCategories } from '../data/services'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    equipmentType: '',
    problemDescription: '',
  })

  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}

    // Name: required, minimum 2 characters
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    // Phone: required, 10-digit Indian mobile format
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number'
    }

    // Equipment Type: required
    if (!formData.equipmentType) {
      newErrors.equipmentType = 'Please select an equipment type'
    }

    // Problem Description: required, max 500 characters
    if (!formData.problemDescription.trim()) {
      newErrors.problemDescription = 'Please describe the problem'
    } else if (formData.problemDescription.length > 500) {
      newErrors.problemDescription = 'Description must be 500 characters or fewer'
    }

    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear error for the field being edited
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[name]
        return updated
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setIsSubmitted(false)
      return
    }

    // Valid submission - show success and clear form
    setErrors({})
    setIsSubmitted(true)
    setFormData({
      name: '',
      phone: '',
      equipmentType: '',
      problemDescription: '',
    })
  }

  if (isSubmitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center" role="alert">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-12 h-12 text-green-500 mx-auto mb-3"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25z"
            clipRule="evenodd"
          />
        </svg>
        <h3 className="text-lg font-bold text-green-800 mb-1">Inquiry Submitted Successfully</h3>
        <p className="text-green-700 text-sm">
          Thank you for reaching out. We will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setIsSubmitted(false)}
          className="mt-4 px-4 py-2 min-h-[44px] bg-dark-blue text-white rounded hover:bg-opacity-90 transition-colors duration-200 text-sm"
        >
          Submit Another Inquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name Field */}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-dark-blue mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="contact-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          aria-describedby={errors.name ? 'name-error' : undefined}
          aria-invalid={!!errors.name}
          className={`w-full px-4 py-2 min-h-[44px] border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gold transition-colors duration-200 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Your full name"
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      {/* Phone Field */}
      <div>
        <label htmlFor="contact-phone" className="block text-sm font-medium text-dark-blue mb-1">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          id="contact-phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
          aria-invalid={!!errors.phone}
          className={`w-full px-4 py-2 min-h-[44px] border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gold transition-colors duration-200 ${
            errors.phone ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="10-digit mobile number"
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Equipment Type Dropdown */}
      <div>
        <label htmlFor="contact-equipment" className="block text-sm font-medium text-dark-blue mb-1">
          Equipment Type <span className="text-red-500">*</span>
        </label>
        <select
          id="contact-equipment"
          name="equipmentType"
          value={formData.equipmentType}
          onChange={handleChange}
          aria-describedby={errors.equipmentType ? 'equipment-error' : undefined}
          aria-invalid={!!errors.equipmentType}
          className={`w-full px-4 py-2 min-h-[44px] border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gold transition-colors duration-200 ${
            errors.equipmentType ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select equipment type</option>
          {equipmentCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.equipmentType && (
          <p id="equipment-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.equipmentType}
          </p>
        )}
      </div>

      {/* Problem Description Textarea */}
      <div>
        <label htmlFor="contact-description" className="block text-sm font-medium text-dark-blue mb-1">
          Problem Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-description"
          name="problemDescription"
          value={formData.problemDescription}
          onChange={handleChange}
          rows={4}
          aria-describedby={
            errors.problemDescription
              ? 'description-error description-counter'
              : 'description-counter'
          }
          aria-invalid={!!errors.problemDescription}
          className={`w-full px-4 py-2 min-h-[44px] border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-gold transition-colors duration-200 resize-vertical ${
            errors.problemDescription ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Describe the issue with your equipment"
        />
        <div className="flex justify-between items-center mt-1">
          {errors.problemDescription ? (
            <p id="description-error" className="text-sm text-red-600" role="alert">
              {errors.problemDescription}
            </p>
          ) : (
            <span />
          )}
          <span
            id="description-counter"
            className={`text-xs ${
              formData.problemDescription.length > 500 ? 'text-red-600' : 'text-grey'
            }`}
          >
            {formData.problemDescription.length}/500
          </span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-3 min-h-[44px] bg-dark-blue text-white font-semibold rounded-lg hover:bg-opacity-90 hover:shadow-md transition-all duration-200 text-base"
      >
        Submit Inquiry
      </button>
    </form>
  )
}

export default ContactForm
