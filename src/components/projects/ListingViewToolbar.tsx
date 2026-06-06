import { LayoutGrid, List } from 'lucide-react'

export type ListingViewMode = 'grid' | 'list'

type ListingViewToolbarProps = {
  viewMode: ListingViewMode
  onViewModeChange: (mode: ListingViewMode) => void
  showing: number
  total: number
  page: number
  totalPages: number
}

export default function ListingViewToolbar({
  viewMode,
  onViewModeChange,
  showing,
  total,
  page,
  totalPages,
}: ListingViewToolbarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <p className="text-text-secondary text-sm font-lato">
        Showing <span className="font-bold text-dark-navy">{showing}</span> of{' '}
        <span className="font-bold text-dark-navy">{total}</span> listings
        {totalPages > 1 && (
          <span className="text-text-muted">
            {' '}
            · Page {page} of {totalPages}
          </span>
        )}
      </p>

      <div className="flex items-center gap-1 border border-border-light rounded-md p-1 bg-surface-white w-fit">
        <button
          type="button"
          onClick={() => onViewModeChange('grid')}
          aria-pressed={viewMode === 'grid'}
          className={`flex items-center gap-1.5 px-3 py-2 rounded text-xs font-oswald uppercase tracking-wider transition-colors ${
            viewMode === 'grid'
              ? 'bg-dark-navy text-text-inverse'
              : 'text-text-secondary hover:text-dark-navy'
          }`}
        >
          <LayoutGrid size={15} />
          Grid
        </button>
        <button
          type="button"
          onClick={() => onViewModeChange('list')}
          aria-pressed={viewMode === 'list'}
          className={`flex items-center gap-1.5 px-3 py-2 rounded text-xs font-oswald uppercase tracking-wider transition-colors ${
            viewMode === 'list'
              ? 'bg-dark-navy text-text-inverse'
              : 'text-text-secondary hover:text-dark-navy'
          }`}
        >
          <List size={15} />
          List
        </button>
      </div>
    </div>
  )
}
