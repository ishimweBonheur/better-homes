import { MapPin, DollarSign } from 'lucide-react'
import {
  locationRegions,
  priceRanges,
  rentPriceRanges,
  type PriceFilterMode,
  type ListingCategoryFilter,
  type ListingRegion,
  type ProjectFilterState,
} from '../../data/projects'

type ProjectFiltersProps = {
  filters: ProjectFilterState
  onChange: (filters: ProjectFilterState) => void
  categoryOptions: { value: ListingCategoryFilter; label: string }[]
  showPriceMode?: boolean
}

export default function ProjectFilters({
  filters,
  onChange,
  categoryOptions,
  showPriceMode = true,
}: ProjectFiltersProps) {
  const ranges = filters.priceMode === 'rent' ? rentPriceRanges : priceRanges

  const set = (patch: Partial<ProjectFilterState>) => {
    onChange({ ...filters, ...patch })
  }

  return (
    <div className="bg-surface-white border border-border-light rounded-md p-5 md:p-6 shadow-sm mb-8 md:mb-10">
      <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-5 md:mb-6">
        {categoryOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => set({ category: option.value })}
            className={
              filters.category === option.value ? 'filter-chip filter-chip-active' : 'filter-chip'
            }
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label
            htmlFor="filter-location"
            className="flex items-center gap-1.5 text-xs font-lato text-text-secondary mb-1.5"
          >
            <MapPin size={14} className="text-orange-accent" />
            Location
          </label>
          <select
            id="filter-location"
            value={filters.region}
            onChange={(e) => set({ region: e.target.value as ListingRegion | 'all' })}
            className="field-input"
          >
            {locationRegions.map((region) => (
              <option key={region.value} value={region.value}>
                {region.label}
              </option>
            ))}
          </select>
        </div>

        {showPriceMode && (
          <div>
            <label
              htmlFor="filter-price-mode"
              className="flex items-center gap-1.5 text-xs font-lato text-text-secondary mb-1.5"
            >
              <DollarSign size={14} className="text-orange-accent" />
              Price Type
            </label>
            <select
              id="filter-price-mode"
              value={filters.priceMode}
              onChange={(e) =>
                set({
                  priceMode: e.target.value as PriceFilterMode,
                  priceRange: 'all',
                })
              }
              className="field-input"
            >
              <option value="sale">Sale Price</option>
              <option value="rent">Monthly Rent</option>
            </select>
          </div>
        )}

        <div className={showPriceMode ? '' : 'sm:col-span-2'}>
          <label
            htmlFor="filter-budget"
            className="flex items-center gap-1.5 text-xs font-lato text-text-secondary mb-1.5"
          >
            <DollarSign size={14} className="text-orange-accent" />
            Budget
          </label>
          <select
            id="filter-budget"
            value={filters.priceRange}
            onChange={(e) => set({ priceRange: e.target.value })}
            className="field-input"
          >
            {ranges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={() =>
              onChange({
                category: 'all',
                region: 'all',
                priceRange: 'all',
                priceMode: filters.priceMode,
              })
            }
            className="w-full font-oswald font-bold uppercase text-xs tracking-widest px-4 py-2.5 rounded-md border border-border-light text-text-secondary hover:border-orange-accent hover:text-orange-accent transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  )
}
