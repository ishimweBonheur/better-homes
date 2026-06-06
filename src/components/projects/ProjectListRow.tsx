import { Link } from 'react-router-dom'
import { MapPin, Bed, Bath, Maximize, ShoppingCart, Check, LandPlot, ArrowRight } from 'lucide-react'
import type { ProjectListing } from '../../data/projects'
import {
  getCardPrice,
  getAvailabilityLabel,
  getTypeLabel,
  isProperty,
  isPlot,
  isBuyable,
  isRentable,
  isUnavailable,
  resolveInquiryType,
} from '../../data/projects'
import { useCart } from '../../context/CartContext'
import ListingMarketBadge from './ListingMarketBadge'

type ProjectListRowProps = {
  listing: ProjectListing
  showAddToCart?: boolean
}

export default function ProjectListRow({ listing, showAddToCart = false }: ProjectListRowProps) {
  const { addToCart, isInCart } = useCart()
  const inCart = isInCart(listing.id)
  const property = isProperty(listing)
  const plot = isPlot(listing)
  const canAdd = isBuyable(listing) || isRentable(listing)

  const badgeLabel = property && listing.availability
    ? plot
      ? `Plot · ${getAvailabilityLabel(listing.availability)}`
      : getAvailabilityLabel(listing.availability)
    : 'Service Package'

  const handleAddToCart = () => {
    if (canAdd) addToCart(listing, resolveInquiryType(listing, 'buy'))
  }

  return (
    <article className="group bg-surface-white border border-border-light rounded-md overflow-hidden hover:border-orange-accent/40 transition-colors">
      <div className="flex flex-col sm:flex-row">
        <Link
          to={`/projects/${listing.id}`}
          className="relative sm:w-56 md:w-64 flex-shrink-0 overflow-hidden"
        >
          <img
            src={listing.image}
            alt={listing.alt}
            className={`w-full h-44 sm:h-full sm:min-h-[180px] object-cover ${
              isUnavailable(listing) ? 'opacity-75 grayscale-[30%]' : ''
            }`}
          />
          <ListingMarketBadge listing={listing} variant="ribbon" />
        </Link>

        <div className="flex-1 p-5 md:p-6 flex flex-col min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
            <div>
              <p className="font-oswald uppercase text-[0.65rem] tracking-[0.15em] text-orange-accent mb-1">
                {badgeLabel}
              </p>
              <h3 className="font-oswald font-bold text-dark-navy text-lg uppercase tracking-wide group-hover:text-orange-accent transition-colors">
                <Link to={`/projects/${listing.id}`}>{listing.title}</Link>
              </h3>
              <ListingMarketBadge listing={listing} variant="pill" className="mt-1.5" />
            </div>
            <p className="font-oswald font-bold text-orange-accent text-sm md:text-base whitespace-nowrap">
              {getCardPrice(listing)}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-text-secondary text-xs font-lato mb-2">
            <MapPin size={13} className="text-orange-accent flex-shrink-0" />
            {listing.location}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-text-muted text-xs font-lato mb-3">
            {plot ? (
              <>
                <span className="flex items-center gap-1">
                  <LandPlot size={13} /> {getTypeLabel(listing.type)}
                </span>
                <span className="flex items-center gap-1">
                  <Maximize size={13} /> {listing.sqft.toLocaleString()} sqft land
                </span>
              </>
            ) : (
              <>
                {listing.bedrooms > 0 && (
                  <span className="flex items-center gap-1">
                    <Bed size={13} /> {listing.bedrooms} bed
                  </span>
                )}
                {listing.bathrooms > 0 && (
                  <span className="flex items-center gap-1">
                    <Bath size={13} /> {listing.bathrooms} bath
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Maximize size={13} /> {listing.sqft.toLocaleString()} sqft
                </span>
              </>
            )}
          </div>

          <p className="text-text-secondary text-sm font-lato leading-relaxed line-clamp-2 mb-4 flex-1">
            {listing.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-border-light">
            {showAddToCart && (
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={inCart || !canAdd}
                className={`inline-flex items-center gap-2 font-oswald font-bold uppercase text-xs tracking-widest px-4 py-2 rounded-md transition-all duration-300 ${
                  inCart
                    ? 'bg-green-600 text-text-inverse cursor-default'
                    : !canAdd
                      ? 'bg-border-light text-text-muted cursor-not-allowed'
                      : 'bg-orange-accent hover:bg-orange-accent-hover text-text-inverse'
                }`}
              >
                {inCart ? (
                  <>
                    <Check size={14} /> In Cart
                  </>
                ) : !canAdd ? (
                  <>Unavailable</>
                ) : (
                  <>
                    <ShoppingCart size={14} /> Add to Cart
                  </>
                )}
              </button>
            )}
            <Link
              to={`/projects/${listing.id}`}
              className="inline-flex items-center gap-1.5 font-lato text-sm text-dark-navy border-b border-dark-navy pb-0.5 hover:text-orange-accent hover:border-orange-accent transition-colors"
            >
              View details
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
