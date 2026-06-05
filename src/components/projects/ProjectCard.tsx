import { MapPin, Bed, Bath, Maximize, ShoppingCart, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ProjectListing } from '../../data/projects'
import { formatPrice } from '../../data/projects'
import { useCart } from '../../context/CartContext'
import AnimateOnScroll from '../ui/AnimateOnScroll'

type ProjectCardProps = {
  listing: ProjectListing
  index?: number
  showAddToCart?: boolean
}

export default function ProjectCard({ listing, index = 0, showAddToCart = false }: ProjectCardProps) {
  const { addToCart, isInCart } = useCart()
  const inCart = isInCart(listing.id)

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
          className="w-full h-52 md:h-56 object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 text-xs font-oswald font-bold uppercase tracking-wide px-3 py-1 rounded-full ${
            listing.status === 'for-sale'
              ? 'bg-orange-accent text-text-inverse'
              : 'bg-brand-blue text-text-inverse'
          }`}
        >
          {listing.status === 'for-sale' ? 'For Sale' : 'Service Package'}
        </span>
      </Link>

      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-oswald font-bold text-dark-navy text-lg uppercase tracking-wide">
            {listing.title}
          </h3>
          <p className="font-oswald font-bold text-orange-accent text-lg whitespace-nowrap">
            {formatPrice(listing.price)}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-text-secondary text-xs font-lato mb-3">
          <MapPin size={14} className="text-orange-accent flex-shrink-0" />
          {listing.location}
        </div>

        <div className="flex items-center gap-4 text-text-muted text-xs font-lato mb-4">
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
        </div>

        <p className="text-text-secondary text-sm font-lato leading-relaxed mb-5 line-clamp-2">
          {listing.description}
        </p>

        <div className="flex items-center gap-3">
          {showAddToCart && (
            <button
              type="button"
              onClick={() => addToCart(listing)}
              disabled={inCart}
              className={`flex-1 flex items-center justify-center gap-2 font-oswald font-bold uppercase text-xs tracking-widest px-4 py-2.5 rounded-full transition-all duration-300 ${
                inCart
                  ? 'bg-green-600 text-text-inverse cursor-default'
                  : 'bg-orange-accent hover:bg-orange-accent-hover text-text-inverse hover:shadow-accent-glow hover:scale-105'
              }`}
            >
              {inCart ? (
                <>
                  <Check size={16} /> In Cart
                </>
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
