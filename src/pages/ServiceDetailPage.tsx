import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import ServiceBookingForm from '../components/forms/ServiceBookingForm'
import { getServiceById } from '../data/services'

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>()
  const service = id ? getServiceById(id) : undefined

  if (!service) {
    return (
      <section className="pt-28 pb-20 text-center">
        <h1 className="font-oswald font-bold text-2xl text-dark-navy uppercase mb-4">
          Service Not Found
        </h1>
        <Link to="/services" className="text-orange-accent hover:underline font-lato text-sm">
          Back to all services
        </Link>
      </section>
    )
  }

  return (
    <>
      <section className="pt-24 md:pt-28 pb-10 bg-dark-navy text-text-inverse">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-text-muted hover:text-orange-accent font-lato text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Services
          </Link>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h1 className="font-oswald font-bold text-3xl md:text-5xl uppercase tracking-wider mb-3">
                {service.title}
              </h1>
              <p className="text-text-muted font-lato text-sm md:text-base mb-6">{service.subtitle}</p>
              <p className="text-text-inverse-muted font-lato text-sm leading-relaxed">
                {service.longDescription}
              </p>
            </div>
            <div className="overflow-hidden rounded-lg aspect-[4/3]">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-surface-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-oswald font-bold text-xl text-dark-navy uppercase tracking-wide mb-4">
                What&apos;s Included
              </h2>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-text-secondary text-sm font-lato"
                  >
                    <Check size={18} className="text-orange-accent flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-5 bg-surface-white border border-border-light rounded-lg">
                <h3 className="font-oswald font-bold text-sm text-dark-navy uppercase tracking-wide mb-3">
                  Available Service Types
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.subtypes.map((st) => (
                    <span
                      key={st.id}
                      className="text-xs font-lato text-text-secondary bg-surface-light border border-border-light px-3 py-1.5 rounded-full"
                    >
                      {st.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ServiceBookingForm service={service} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
