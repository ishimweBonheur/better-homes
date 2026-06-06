import { Link } from 'react-router-dom'
import { Hammer, Paintbrush, Building2, MessageSquare } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import AnimateOnScroll from '../components/ui/AnimateOnScroll'
import { services } from '../data/services'

const iconMap = {
  construction: Hammer,
  renovation: Paintbrush,
  extension: Building2,
  consultation: MessageSquare,
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive construction, renovation, and real estate solutions tailored to your vision."
      />

      <section className="py-16 md:py-24 bg-surface-white">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {services.map((service, index) => {
              const Icon = iconMap[service.id as keyof typeof iconMap]
              return (
                <AnimateOnScroll key={service.id} delay={index * 100} variant="fade-up">
                  <article
                    id={service.id}
                    className="h-full card-section p-8 md:p-10 hover:border-orange-accent/40 hover:shadow-lg transition-all duration-300 scroll-mt-28"
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-full border-2 border-orange-accent flex items-center justify-center text-orange-accent">
                        <Icon size={26} />
                      </div>
                      <div>
                        <h2 className="text-section-title text-dark-navy">{service.title}</h2>
                        <p className="text-section-subtitle">{service.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-section-subtitle leading-relaxed mb-6">{service.description}</p>

                    <ul className="space-y-2 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-section-subtitle">
                          <span className="accent-dot" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link to={`/services/${service.id}`} className="btn-primary rounded-md text-xs px-6 py-3">
                        View Details & Book
                      </Link>
                      <Link to="/free-quote" className="text-card-title text-dark-navy hover:text-orange-accent transition-colors">
                        Quick Quote
                      </Link>
                    </div>
                  </article>
                </AnimateOnScroll>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
