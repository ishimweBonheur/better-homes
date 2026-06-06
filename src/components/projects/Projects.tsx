import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'
import AnimateOnScroll from '../ui/AnimateOnScroll'
import {
  getRealEstateListings,
  getAvailabilityLabel,
  getTypeLabel,
  isPlot,
  isProperty,
  canBuy,
  canRent,
  isSold,
  isRented,
  isUnavailable,
  formatPrice,
  formatRentPrice,
} from '../../data/projects'
import type { ProjectListing } from '../../data/projects'
import ListingMarketBadge from './ListingMarketBadge'

const featured = getRealEstateListings().slice(0, 3)

function ListingSpecs({ listing }: { listing: ProjectListing }) {
  if (isPlot(listing)) {
    return (
      <p className="font-lato text-xs text-text-muted">
        {getTypeLabel(listing.type)} &middot; {listing.sqft.toLocaleString()} sqft land
      </p>
    )
  }

  const parts: string[] = []
  if (listing.bedrooms > 0) parts.push(`${listing.bedrooms} bed`)
  if (listing.bathrooms > 0) parts.push(`${listing.bathrooms} bath`)
  parts.push(`${listing.sqft.toLocaleString()} sqft`)

  return <p className="font-lato text-xs text-text-muted">{parts.join('  ·  ')}</p>
}

function ListingPricing({ listing }: { listing: ProjectListing }) {
  if (!isProperty(listing)) {
    return (
      <p className="font-oswald font-bold text-dark-navy text-sm tracking-wide">
        {formatPrice(listing.price)}
      </p>
    )
  }

  return (
    <div className="font-oswald text-sm tracking-wide space-y-0.5">
      {canBuy(listing) && listing.price > 0 && (
        <p className={`font-bold ${isSold(listing) ? 'text-text-muted line-through' : 'text-dark-navy'}`}>
          {formatPrice(listing.price)}
          <span className="font-lato font-normal text-text-muted text-xs ml-1.5">
            {isSold(listing) ? 'sold' : 'sale'}
          </span>
        </p>
      )}
      {canRent(listing) && listing.rentPrice && (
        <p className={`font-bold ${isRented(listing) ? 'text-text-muted line-through' : 'text-dark-navy'}`}>
          {formatRentPrice(listing.rentPrice)}
          <span className="font-lato font-normal text-text-muted text-xs ml-1.5">
            {isRented(listing) ? 'rented' : 'rent'}
          </span>
        </p>
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 w-full -mt-12 md:-mt-16 lg:-mt-20 pb-28 md:pb-32 scroll-offset"
    >
      <div className="container-site">
        <div className="relative card-section shadow-project-card mt-10">
          <div className="px-6 pt-10 pb-12 md:px-10 md:pt-14 md:pb-16">
        <AnimateOnScroll className="max-w-2xl mb-10 md:mb-14">
          <p className="font-oswald uppercase text-xs tracking-[0.2em] text-text-muted mb-3">
            Listings
          </p>
          <h2 className="font-oswald font-bold text-2xl md:text-3xl text-dark-navy uppercase tracking-wide mb-4">
            Our Projects
          </h2>
          <p className="font-lato text-sm text-text-secondary leading-relaxed">
            Homes, plots, and commercial properties across Rwanda — available for sale, for rent, or both.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-px bg-border-light border border-border-light">
          {featured.map((listing, index) => (
            <AnimateOnScroll
              key={listing.id}
              delay={index * 100}
              variant="fade-up"
              as="article"
              className="bg-surface-white group"
            >
              <Link to={`/projects/${listing.id}`} className="block h-full">
                <div className="relative overflow-hidden border-b border-border-light">
                  <img
                    src={listing.image}
                    alt={listing.alt}
                    className={`w-full h-52 md:h-56 object-cover transition-all duration-500 ${
                      isUnavailable(listing)
                        ? 'opacity-75 grayscale-[40%]'
                        : 'grayscale-[15%] group-hover:grayscale-0'
                    }`}
                  />
                  <ListingMarketBadge listing={listing} variant="ribbon" />
                </div>

                <div className="p-6 md:p-7">
                  <ListingMarketBadge listing={listing} variant="pill" className="mb-2" />
                  {isProperty(listing) && listing.availability && (
                    <p className="font-oswald uppercase text-[0.65rem] tracking-[0.18em] text-orange-accent mb-2">
                      {isPlot(listing)
                        ? `Plot — ${getAvailabilityLabel(listing.availability)}`
                        : getAvailabilityLabel(listing.availability)}
                    </p>
                  )}

                  <h3 className="font-oswald font-bold text-base uppercase tracking-wide text-dark-navy mb-2 group-hover:text-orange-accent transition-colors">
                    {listing.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-text-secondary mb-3">
                    <MapPin size={13} className="text-text-muted flex-shrink-0" />
                    <span className="font-lato text-xs">{listing.location}</span>
                  </div>

                  <div className="mb-3">
                    <ListingPricing listing={listing} />
                  </div>

                  <ListingSpecs listing={listing} />

                  <p className="font-lato text-xs text-text-secondary leading-relaxed mt-4 line-clamp-2">
                    {listing.description}
                  </p>

                  <p className="mt-5 font-oswald uppercase text-[0.65rem] tracking-[0.15em] text-dark-navy group-hover:text-orange-accent transition-colors inline-flex items-center gap-1.5">
                    View listing
                    <ArrowRight size={12} />
                  </p>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={200} className="mt-10 md:mt-12 pt-8 border-t border-border-light">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-lato text-sm text-dark-navy border-b border-dark-navy pb-0.5 hover:text-orange-accent hover:border-orange-accent transition-colors"
          >
            Explore more listings
            <ArrowRight size={14} />
          </Link>
        </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}
