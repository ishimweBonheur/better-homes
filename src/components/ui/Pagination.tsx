import { ChevronLeft, ChevronRight } from 'lucide-react'

type PaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav
      className="flex items-center justify-center gap-1 md:gap-2 mt-10 md:mt-12"
      aria-label="Listings pagination"
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="flex items-center gap-1 px-3 py-2 font-lato text-sm text-text-secondary border border-border-light rounded-md hover:border-orange-accent hover:text-orange-accent transition-colors disabled:opacity-40 disabled:pointer-events-none"
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          aria-current={p === page ? 'page' : undefined}
          className={`min-w-9 h-9 px-2 font-oswald text-sm border rounded-md transition-colors ${
            p === page
              ? 'bg-orange-accent text-text-inverse border-orange-accent'
              : 'bg-surface-white text-dark-navy border-border-light hover:border-orange-accent hover:text-orange-accent'
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="flex items-center gap-1 px-3 py-2 font-lato text-sm text-text-secondary border border-border-light rounded-md hover:border-orange-accent hover:text-orange-accent transition-colors disabled:opacity-40 disabled:pointer-events-none"
        aria-label="Next page"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={16} />
      </button>
    </nav>
  )
}
