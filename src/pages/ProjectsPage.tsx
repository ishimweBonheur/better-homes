import { useMemo, useState } from 'react'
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
  projectListings,
  filterProjectListings,
  type ListingCategoryFilter,
  type ProjectFilterState,
} from '../data/projects'

const categoryOptions: { value: ListingCategoryFilter; label: string }[] = [
  { value: 'all', label: 'All Listings' },
  { value: 'for-sale', label: 'For Sale' },
  { value: 'for-rent', label: 'For Rent' },
  { value: 'plots', label: 'Plots' },
  { value: 'service-package', label: 'Service Packages' },
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
]

export default function ProjectsPage() {
  const [viewMode, setViewMode] = useState<ListingViewMode>('grid')
  const [filters, setFilters] = useState<ProjectFilterState>({
    category: 'all',
    region: 'all',
    priceRange: 'all',
    priceMode: 'sale',
  })

  const filtered = useMemo(
    () => filterProjectListings(projectListings, filters),
    [filters],
  )

  const { page, setPage, totalPages, paginatedItems, totalItems } = usePaginatedListings(filtered)

  return (
    <>
      <PageHero
        title="Projects & Listings"
        subtitle="Browse properties, plots, and construction packages. Filter by type, location, and budget."
      />

      <SectionBackground
        image={sectionBackgrounds.projects}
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

          {filtered.length === 0 && (
            <p className="text-center text-text-secondary font-lato py-12 bg-surface-white/95 backdrop-blur-sm rounded-lg border border-border-light">
              No listings match your filters. Try adjusting location or budget.
            </p>
          )}

          {filtered.length > 0 && (
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          )}
        </div>
      </SectionBackground>
    </>
  )
}
