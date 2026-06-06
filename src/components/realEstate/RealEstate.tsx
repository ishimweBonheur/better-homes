import { Link } from 'react-router-dom'
import { Home, Key, Map, Building2 } from 'lucide-react'
import AnimateOnScroll from '../ui/AnimateOnScroll'
import ProjectCard from '../projects/ProjectCard'
import { getRealEstateListings, getRealEstateSummary } from '../../data/projects'

const featured = getRealEstateListings().slice(0, 3)
const summary = getRealEstateSummary()

const summaryCards = [
  {
    icon: Home,
    value: summary.homesForSale,
    label: 'Homes for Sale',
    color: 'text-orange-accent',
    bg: 'bg-orange-accent/10',
  },
  {
    icon: Key,
    value: summary.homesForRent,
    label: 'Homes for Rent',
    color: 'text-brand-blue',
    bg: 'bg-brand-blue/10',
  },
  {
    icon: Map,
    value: summary.plotsForSale,
    label: 'Plots for Sale',
    color: 'text-orange-accent',
    bg: 'bg-orange-accent/10',
  },
  {
    icon: Building2,
    value: summary.plotsForRent,
    label: 'Plots for Rent',
    color: 'text-brand-blue',
    bg: 'bg-brand-blue/10',
  },
]

export default function RealEstate() {
  return (
    <section id="real-estate" className="py-16 md:py-24 bg-surface-light scroll-offset">
      <div className="container-site">
        <AnimateOnScroll className="section-header mb-4">
          <div className="section-header-line w-12 md:w-20 shrink-0 flex-none" />
          <h2 className="text-section-title text-center text-dark-navy shrink-0">Real Estate</h2>
          <div className="section-header-line w-12 md:w-20 shrink-0 flex-none" />
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <p className="text-section-subtitle text-center mb-10 md:mb-12 max-w-2xl mx-auto">
            Homes, commercial spaces, and plots across Rwanda — for sale, for rent, or both.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
          {summaryCards.map((card, index) => (
            <AnimateOnScroll key={card.label} delay={index * 80} variant="scale-in">
              <div className="bg-surface-white border border-border-light rounded-xl p-5 md:p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <div
                  className={`w-11 h-11 rounded-full ${card.bg} flex items-center justify-center mx-auto mb-3`}
                >
                  <card.icon size={22} className={card.color} />
                </div>
                <p className="font-oswald font-bold text-2xl md:text-3xl text-dark-navy">{card.value}</p>
                <p className="text-xs md:text-sm font-lato text-text-secondary mt-1">{card.label}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-12">
          {featured.map((listing, index) => (
            <ProjectCard key={listing.id} listing={listing} index={index} showAddToCart />
          ))}
        </div>

        <AnimateOnScroll delay={200} className="flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/real-estate" className="btn-primary text-center">
            Browse All Real Estate
          </Link>
          <Link
            to="/real-estate?category=plots"
            className="font-oswald font-bold uppercase text-xs tracking-widest px-8 py-3.5 rounded-full border-2 border-dark-navy text-dark-navy hover:bg-dark-navy hover:text-text-inverse transition-all duration-300 text-center"
          >
            View Plots
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
