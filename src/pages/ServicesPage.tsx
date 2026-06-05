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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {services.map((service, index) => {
              const Icon = iconMap[service.id as keyof typeof iconMap]
              return (
                <AnimateOnScroll key={service.id} delay={index * 100} variant="fade-up">
                  <article
                    id={service.id}
                    className="h-full border border-border-light rounded-lg p-8 md:p-10 hover:border-orange-accent/40 hover:shadow-lg transition-all duration-300 scroll-mt-28"
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-full border-2 border-orange-accent flex items-center justify-center text-orange-accent">
                        <Icon size={26} />
                      </div>
                      <div>
                        <h2 className="font-oswald font-bold text-xl md:text-2xl text-dark-navy uppercase tracking-wide">
                          {service.title}
                        </h2>
                        <p className="text-text-secondary text-sm font-lato">{service.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-text-secondary font-lato text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-8">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-text-secondary text-sm font-lato"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-accent flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/services/${service.id}`}
                        className="inline-block bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-xs tracking-widest px-6 py-3 rounded-full transition-all duration-300 hover:shadow-accent-glow"
                      >
                        View Details & Book
                      </Link>
                      <Link
                        to="/free-quote"
                        className="font-oswald font-bold uppercase text-xs tracking-widest text-dark-navy hover:text-orange-accent transition-colors"
                      >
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
