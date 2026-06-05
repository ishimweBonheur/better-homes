import { useState, type FormEvent } from 'react'
import type { Service } from '../../data/services'

type ServiceBookingFormProps = {
  service: Service
}

export default function ServiceBookingForm({ service }: ServiceBookingFormProps) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClass =
    'w-full bg-surface-input border border-border-light rounded-md px-4 py-3 text-sm font-lato text-text-primary placeholder:text-text-muted focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 transition-all duration-300'

  if (submitted) {
    return (
      <div className="bg-surface-white border border-border-light rounded-lg p-8 text-center shadow-md">
        <h3 className="font-oswald font-bold text-2xl text-dark-navy uppercase mb-3">
          Booking Request Sent
        </h3>
        <p className="text-text-secondary font-lato text-sm">
          Thank you for your {service.title.toLowerCase()} inquiry. Our team will review your
          requirements and contact you within 24 hours.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface-white border border-border-light rounded-lg p-6 md:p-8 shadow-md space-y-5"
    >
      <div>
        <h3 className="font-oswald font-bold text-xl text-dark-navy uppercase tracking-wide mb-1">
          Book This Service
        </h3>
        <p className="text-text-secondary text-sm font-lato">
          Tell us exactly what you need so we can prepare an accurate quote.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-name" className="block text-sm font-lato text-text-secondary mb-1.5">
            Full Name
          </label>
          <input id="booking-name" name="name" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="booking-email" className="block text-sm font-lato text-text-secondary mb-1.5">
            Email
          </label>
          <input id="booking-email" name="email" type="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="booking-phone" className="block text-sm font-lato text-text-secondary mb-1.5">
            Phone
          </label>
          <input id="booking-phone" name="phone" type="tel" className={inputClass} />
        </div>
        <div>
          <label htmlFor="booking-subtype" className="block text-sm font-lato text-text-secondary mb-1.5">
            Type of {service.title}
          </label>
          <select id="booking-subtype" name="subtype" required className={inputClass}>
            <option value="">Select service type</option>
            {service.subtypes.map((st) => (
              <option key={st.id} value={st.id}>
                {st.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="booking-property" className="block text-sm font-lato text-text-secondary mb-1.5">
            Property Type
          </label>
          <select id="booking-property" name="property" required className={inputClass}>
            <option value="">Select property type</option>
            <option value="house">House</option>
            <option value="apartment">Apartment / Condo</option>
            <option value="commercial">Commercial</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="booking-sqft" className="block text-sm font-lato text-text-secondary mb-1.5">
            Approx. Square Footage
          </label>
          <input
            id="booking-sqft"
            name="sqft"
            type="number"
            min={1}
            placeholder="e.g. 1800"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="booking-budget" className="block text-sm font-lato text-text-secondary mb-1.5">
            Estimated Budget
          </label>
          <select id="booking-budget" name="budget" className={inputClass}>
            <option value="">Select budget range</option>
            <option value="under-25k">Under $25,000</option>
            <option value="25k-75k">$25,000 – $75,000</option>
            <option value="75k-150k">$75,000 – $150,000</option>
            <option value="150k-plus">$150,000+</option>
          </select>
        </div>
        <div>
          <label htmlFor="booking-timeline" className="block text-sm font-lato text-text-secondary mb-1.5">
            Preferred Timeline
          </label>
          <select id="booking-timeline" name="timeline" className={inputClass}>
            <option value="">Select timeline</option>
            <option value="asap">As soon as possible</option>
            <option value="1-3months">1–3 months</option>
            <option value="3-6months">3–6 months</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="booking-scope" className="block text-sm font-lato text-text-secondary mb-1.5">
          Scope of Work
        </label>
        <textarea
          id="booking-scope"
          name="scope"
          rows={4}
          required
          placeholder="Describe the rooms, materials, finishes, or structural changes you have in mind..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <div>
        <label htmlFor="booking-details" className="block text-sm font-lato text-text-secondary mb-1.5">
          Additional Details
        </label>
        <textarea
          id="booking-details"
          name="details"
          rows={3}
          placeholder="Access restrictions, existing conditions, inspiration links, special requirements..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-sm tracking-widest py-3.5 rounded-full transition-all duration-300 hover:shadow-accent-glow"
      >
        Submit Booking Request
      </button>
    </form>
  )
}
