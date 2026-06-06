import type { FormEvent } from 'react'
import { useState } from 'react'

type QuoteFormProps = {
  variant?: 'full' | 'compact'
}

export default function QuoteForm({ variant = 'full' }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-surface-white border border-border-light rounded-lg p-8 md:p-10 text-center shadow-md">
        <h3 className="text-section-title text-dark-navy mb-3">
          Request Received
        </h3>
        <p className="text-section-subtitle">
          Thank you! Our team will contact you within 24 hours with a personalized quote.
        </p>
      </div>
    )
  }

  const inputClass = 'field-input rounded-md'

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-surface-white border border-border-light rounded-lg shadow-md ${
        variant === 'full' ? 'p-6 sm:p-8 md:p-10' : 'p-6'
      }`}
    >
      <div className={`grid gap-4 ${variant === 'full' ? 'md:grid-cols-2 md:gap-5' : ''}`}>
        <div>
          <label htmlFor="quote-name" className="sr-only">Name</label>
          <input id="quote-name" name="name" type="text" placeholder="Full Name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="quote-email" className="sr-only">Email</label>
          <input id="quote-email" name="email" type="email" placeholder="Email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="quote-phone" className="sr-only">Phone</label>
          <input id="quote-phone" name="phone" type="tel" placeholder="Phone" className={inputClass} />
        </div>
        <div>
          <label htmlFor="quote-service" className="sr-only">Service</label>
          <select id="quote-service" name="service" required className={inputClass}>
            <option value="">Select a Service</option>
            <option value="construction">Construction</option>
            <option value="renovation">Renovation</option>
            <option value="extension">Extension</option>
            <option value="consultation">Consultation</option>
          </select>
        </div>
        {variant === 'full' && (
          <>
            <div>
              <label htmlFor="quote-budget" className="sr-only">Budget</label>
              <select id="quote-budget" name="budget" className={inputClass}>
                <option value="">Estimated Budget</option>
                <option value="under-50k">Under $50,000</option>
                <option value="50k-150k">$50,000 – $150,000</option>
                <option value="150k-500k">$150,000 – $500,000</option>
                <option value="500k-plus">$500,000+</option>
              </select>
            </div>
            <div>
              <label htmlFor="quote-timeline" className="sr-only">Timeline</label>
              <select id="quote-timeline" name="timeline" className={inputClass}>
                <option value="">Preferred Timeline</option>
                <option value="asap">As soon as possible</option>
                <option value="1-3months">1–3 months</option>
                <option value="3-6months">3–6 months</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
          </>
        )}
      </div>

      <div className="mt-4 md:mt-5">
        <label htmlFor="quote-message" className="sr-only">Project Details</label>
        <textarea
          id="quote-message"
          name="message"
          rows={variant === 'full' ? 5 : 4}
          placeholder="Describe your project..."
          required
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="flex justify-end mt-5">
        <button
          type="submit"
          className="btn-primary rounded-full"
        >
          Request Free Quote
        </button>
      </div>
    </form>
  )
}
