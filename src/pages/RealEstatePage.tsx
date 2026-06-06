import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Home } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionBackground from '../components/ui/SectionBackground'
import Pagination from '../components/ui/Pagination'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectListRow from '../components/projects/ProjectListRow'
import ProjectFilters from '../components/projects/ProjectFilters'
import ListingViewToolbar, { type ListingViewMode } from '../components/projects/ListingViewToolbar'
import { usePaginatedListings } from '../hooks/usePaginatedListings'
import { sectionBackgrounds } from '../data/sectionBackgrounds'
import {
  getRealEstateListings,
  filterProjectListings,
  type ListingCategoryFilter,
  type ProjectFilterState,
} from '../data/projects'

const categoryOptions: { value: ListingCategoryFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'for-sale', label: 'For Sale' },
  { value: 'for-rent', label: 'For Rent' },
  { value: 'plots', label: 'Plots' },
  { value: 'residential', label: 'Homes' },
  { value: 'commercial', label: 'Commercial' },
]

const validCategories = new Set<string>(categoryOptions.map((o) => o.value))

export default function RealEstatePage() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category')
  const [viewMode, setViewMode] = useState<ListingViewMode>('grid')

  const [filters, setFilters] = useState<ProjectFilterState>({
    category:
      initialCategory && validCategories.has(initialCategory)
        ? (initialCategory as ListingCategoryFilter)
        : 'all',
    region: 'all',
    priceRange: 'all',
    priceMode: 'sale',
  })

  const listings = useMemo(
    () => filterProjectListings(getRealEstateListings(), filters),
    [filters],
  )

  const { page, setPage, totalPages, paginatedItems, totalItems } = usePaginatedListings(listings)

  return (
    <>
      <PageHero
        title="Real Estate"
        subtitle="Find homes, commercial spaces, and plots for sale or rent across Rwanda. Filter by location and budget."
        dark={true}
      />

      <SectionBackground
        image={sectionBackgrounds.realEstate}
        overlayClass="bg-overlay-light-muted"
        className="py-16 md:py-24"
      >
        <div className="container-site">
          <div className="bg-surface-white/95 backdrop-blur-sm border border-border-light rounded-lg shadow-section-card p-4 md:p-6 mb-8">
            <ProjectFilters
              filters={filters}
              onChange={setFilters}
              categoryOptions={categoryOptions}
            />
          </div>

          <ListingViewToolbar
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            showing={paginatedItems.length}
            total={totalItems}
            page={page}
            totalPages={totalPages}
          />

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {paginatedItems.map((listing, index) => (
                <ProjectCard key={listing.id} listing={listing} index={index} showAddToCart />
              ))}
            </div>
          ) : (
            <div className="space-y-4 md:space-y-5">
              {paginatedItems.map((listing) => (
                <ProjectListRow key={listing.id} listing={listing} showAddToCart />
              ))}
            </div>
          )}

          {listings.length === 0 && (
            <div className="text-center py-16 bg-surface-white/95 backdrop-blur-sm rounded-lg border border-border-light">
              <div className="w-16 h-16 mx-auto bg-surface-light rounded-md flex items-center justify-center mb-4">
                <Home size={32} className="text-text-muted" />
              </div>
              <h3 className="font-oswald font-bold text-lg text-dark-navy mb-1">No listings found</h3>
              <p className="text-text-secondary text-sm font-lato">
                Try adjusting your filters or location.
              </p>
              <button
                type="button"
                onClick={() =>
                  setFilters({
                    category: 'all',
                    region: 'all',
                    priceRange: 'all',
                    priceMode: 'sale',
                  })
                }
                className="mt-4 font-lato text-sm text-dark-navy border-b border-dark-navy pb-0.5 hover:text-orange-accent hover:border-orange-accent transition-colors"
              >
                Reset filters
              </button>
            </div>
          )}

          {listings.length > 0 && (
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          )}
        </div>
      </SectionBackground>
    </>
  )
}
