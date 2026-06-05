import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import WhyChooseUs from '../components/whyChooseUs/WhyChooseUs'
import AnimateOnScroll from '../components/ui/AnimateOnScroll'

const milestones = [
  { year: '2008', label: 'Founded in New York' },
  { year: '2015', label: '200+ projects completed' },
  { year: '2020', label: 'Expanded to commercial sector' },
  { year: '2024', label: 'Real estate listings launched' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Building excellence in construction, renovation, and real estate for over 15 years."
      />

      <section className="py-16 md:py-24 bg-surface-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimateOnScroll variant="slide-left">
              <h2 className="font-oswald font-bold text-2xl md:text-4xl text-dark-navy uppercase tracking-wide mb-6">
                Who We Are
              </h2>
              <p className="text-text-secondary font-lato text-sm md:text-base leading-relaxed mb-4">
                Batir Excellence is a full-service construction and real estate company dedicated to
                delivering exceptional results. From custom home builds to property listings, we
                combine craftsmanship with transparency at every stage.
              </p>
              <p className="text-text-secondary font-lato text-sm md:text-base leading-relaxed mb-8">
                Our team of architects, engineers, and project managers work collaboratively to
                ensure your vision becomes reality — on time and within budget.
              </p>
              <Link
                to="/free-quote"
                className="inline-block bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-xs tracking-widest px-8 py-3 rounded-full transition-all duration-300 hover:shadow-accent-glow"
              >
                Start Your Project
              </Link>
            </AnimateOnScroll>

            <AnimateOnScroll variant="slide-right" delay={150}>
              <div className="grid grid-cols-2 gap-4">
                {milestones.map((m) => (
                  <div
                    key={m.year}
                    className="border border-border-light rounded-lg p-6 text-center hover:border-orange-accent/40 transition-colors"
                  >
                    <p className="font-oswald font-bold text-2xl text-orange-accent mb-2">{m.year}</p>
                    <p className="text-text-secondary text-xs font-lato">{m.label}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <WhyChooseUs />
    </>
  )
}
