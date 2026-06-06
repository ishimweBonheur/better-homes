import { MapPin, Bed, Bath, Maximize, ShoppingCart, Check, LandPlot } from 'lucide-react'
import { Link } from 'react-router-dom'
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
import AnimateOnScroll from '../ui/AnimateOnScroll'
import ListingMarketBadge from './ListingMarketBadge'

type ProjectCardProps = {
  listing: ProjectListing
  index?: number
  showAddToCart?: boolean
}

function badgeClass(listing: ProjectListing): string {
  if (!isProperty(listing)) return 'bg-brand-blue text-text-inverse'
  if (listing.availability === 'rent') return 'bg-brand-blue text-text-inverse'
  if (listing.availability === 'both') return 'bg-dark-navy text-text-inverse'
  return 'bg-orange-accent text-text-inverse'
}

export default function ProjectCard({ listing, index = 0, showAddToCart = false }: ProjectCardProps) {
  const { addToCart, isInCart } = useCart()
  const inCart = isInCart(listing.id)
  const property = isProperty(listing)
  const plot = isPlot(listing)
  const badgeLabel = property && listing.availability
    ? plot
      ? `Plot · ${getAvailabilityLabel(listing.availability)}`
      : getAvailabilityLabel(listing.availability)
    : 'Service Package'

  const canAdd = isBuyable(listing) || isRentable(listing)

  const handleAddToCart = () => {
    if (canAdd) addToCart(listing, resolveInquiryType(listing, 'buy'))
  }

  return (
    <AnimateOnScroll
      delay={index * 100}
      variant="scale-in"
      as="article"
      className="group bg-surface-white border border-border-light rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
    >
      <Link to={`/projects/${listing.id}`} className="relative overflow-hidden block">
        <img
          src={listing.image}
          alt={listing.alt}
          className={`w-full h-52 md:h-56 object-cover transition-transform duration-700 group-hover:scale-105 ${
            isUnavailable(listing) ? 'opacity-75 grayscale-[30%]' : ''
          }`}
        />
        <ListingMarketBadge listing={listing} variant="ribbon" />
        <span
          className={`absolute top-3 left-3 z-20 text-xs font-oswald font-bold uppercase tracking-wide px-3 py-1 rounded-full ${badgeClass(listing)}`}
        >
          {badgeLabel}
        </span>
      </Link>

      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="min-w-0">
            <h3 className="font-oswald font-bold text-dark-navy text-lg uppercase tracking-wide">
              {listing.title}
            </h3>
            <ListingMarketBadge listing={listing} variant="pill" className="mt-1.5" />
          </div>
          <p className="font-oswald font-bold text-orange-accent text-sm md:text-base whitespace-nowrap text-right leading-tight">
            {getCardPrice(listing)}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-text-secondary text-xs font-lato mb-3">
          <MapPin size={14} className="text-orange-accent flex-shrink-0" />
          {listing.location}
        </div>

        <div className="flex items-center gap-4 text-text-muted text-xs font-lato mb-4">
          {plot ? (
            <>
              <span className="flex items-center gap-1">
                <LandPlot size={14} /> {getTypeLabel(listing.type)}
              </span>
              <span className="flex items-center gap-1">
                <Maximize size={14} /> {listing.sqft.toLocaleString()} sqft land
              </span>
            </>
          ) : (
            <>
              {listing.bedrooms > 0 && (
                <span className="flex items-center gap-1">
                  <Bed size={14} /> {listing.bedrooms} bed
                </span>
              )}
              {listing.bathrooms > 0 && (
                <span className="flex items-center gap-1">
                  <Bath size={14} /> {listing.bathrooms} bath
                </span>
              )}
              <span className="flex items-center gap-1">
                <Maximize size={14} /> {listing.sqft.toLocaleString()} sqft
              </span>
            </>
          )}
        </div>

        <p className="text-text-secondary text-sm font-lato leading-relaxed mb-5 line-clamp-2">
          {listing.description}
        </p>

        <div className="flex items-center gap-3">
          {showAddToCart && (
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={inCart || !canAdd}
              className={`flex-1 flex items-center justify-center gap-2 font-oswald font-bold uppercase text-xs tracking-widest px-4 py-2.5 rounded-md transition-all duration-300 ${
                inCart
                  ? 'bg-green-600 text-text-inverse cursor-default'
                  : !canAdd
                    ? 'bg-border-light text-text-muted cursor-not-allowed'
                    : 'bg-orange-accent hover:bg-orange-accent-hover text-text-inverse hover:shadow-accent-glow hover:scale-105'
              }`}
            >
              {inCart ? (
                <>
                  <Check size={16} /> In Cart
                </>
              ) : !canAdd ? (
                <>Unavailable</>
              ) : (
                <>
                  <ShoppingCart size={16} /> Add to Cart
                </>
              )}
            </button>
          )}
          <Link
            to={`/projects/${listing.id}`}
            className="font-oswald font-bold uppercase text-xs tracking-widest text-dark-navy hover:text-orange-accent transition-colors px-2"
          >
            Details
          </Link>
        </div>
      </div>
    </AnimateOnScroll>
  )
}
