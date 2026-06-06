import type { ProjectListing } from '../../data/projects'
import { isProperty, isSold, isRented } from '../../data/projects'

type ListingMarketBadgeProps = {
  listing: ProjectListing
  variant?: 'ribbon' | 'inline' | 'pill'
  className?: string
}

export default function ListingMarketBadge({
  listing,
  variant = 'ribbon',
  className = '',
}: ListingMarketBadgeProps) {
  if (!isProperty(listing)) return null

  const sold = isSold(listing)
  const rented = isRented(listing)
  if (!sold && !rented) return null

  if (variant === 'ribbon') {
    return (
      <div className={`absolute inset-0 pointer-events-none z-10 ${className}`}>
        {sold && (
          <span className="absolute top-4 -right-10 rotate-45 bg-dark-navy text-text-inverse font-oswald font-bold uppercase text-[0.65rem] tracking-[0.2em] px-10 py-1.5 shadow-md">
            Sold
          </span>
        )}
        {rented && (
          <span
            className={`absolute ${
              sold ? 'top-14 -right-10' : 'top-4 -right-10'
            } rotate-45 bg-text-muted text-text-inverse font-oswald font-bold uppercase text-[0.65rem] tracking-[0.2em] px-10 py-1.5 shadow-md`}
          >
            Rented
          </span>
        )}
      </div>
    )
  }

  if (variant === 'pill') {
    return (
      <div className={`flex flex-wrap gap-1.5 ${className}`}>
        {sold && (
          <span className="inline-block text-[0.65rem] font-oswald font-bold uppercase tracking-[0.15em] px-2.5 py-0.5 rounded-full bg-dark-navy text-text-inverse">
            Sold
          </span>
        )}
        {rented && (
          <span className="inline-block text-[0.65rem] font-oswald font-bold uppercase tracking-[0.15em] px-2.5 py-0.5 rounded-full bg-text-muted text-text-inverse">
            Rented
          </span>
        )}
      </div>
    )
  }

  return (
    <p className={`font-oswald uppercase text-[0.65rem] tracking-[0.18em] text-text-muted ${className}`}>
      {sold && rented ? 'Sold · Rented' : sold ? 'Sold' : 'Rented'}
    </p>
  )
}
