import { useState } from 'react'
import PageHero from '../components/ui/PageHero'
import ProjectCard from '../components/projects/ProjectCard'
import { projectListings } from '../data/projects'

const filters = ['all', 'for-sale', 'service-package', 'residential', 'commercial'] as const
type Filter = (typeof filters)[number]

const filterLabels: Record<Filter, string> = {
  all: 'All Listings',
  'for-sale': 'For Sale',
  'service-package': 'Service Packages',
  residential: 'Residential',
  commercial: 'Commercial',
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = projectListings.filter((p) => {
    if (filter === 'all') return true
    if (filter === 'for-sale' || filter === 'service-package') return p.status === filter
    return p.type === filter
  })

  return (
    <>
      <PageHero
        title="Projects & Listings"
        subtitle="Browse properties for sale and construction service packages. Add listings to your cart to request a consultation."
      />

      <section className="py-16 md:py-24 bg-surface-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 md:mb-14">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`font-oswald font-bold uppercase text-xs tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 ${
                  filter === f
                    ? 'bg-orange-accent text-text-inverse shadow-accent-glow'
                    : 'bg-surface-white text-dark-navy border border-border-light hover:border-orange-accent'
                }`}
              >
                {filterLabels[f]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((listing, index) => (
              <ProjectCard key={listing.id} listing={listing} index={index} showAddToCart />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-text-secondary font-lato py-12">
              No listings match this filter.
            </p>
          )}
        </div>
      </section>
    </>
  )
}
