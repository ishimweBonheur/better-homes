import { Link, useParams } from 'react-router-dom'
import { MapPin, Bed, Bath, Maximize, ShoppingCart, Check, ArrowLeft, Key, MessageCircle, LandPlot } from 'lucide-react'
import ImageGallery from '../components/projects/ImageGallery'
import {
  getProjectById,
  formatPrice,
  formatRentPrice,
  isProperty,
  canBuy,
  canRent,
  isBuyable,
  isRentable,
  isSold,
  isRented,
  isUnavailable,
  getAvailabilityLabel,
  getTypeLabel,
  isPlot,
} from '../data/projects'
import ListingMarketBadge from '../components/projects/ListingMarketBadge'
import { useCart } from '../hooks/useCart'
import type { InquiryType } from '../context/cartState'

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const project = id ? getProjectById(id) : undefined
  const { addToCart, isInCart, getInquiryType } = useCart()
  const inCart = project ? isInCart(project.id) : false
  const inquiryType = project ? getInquiryType(project.id) : undefined
  const property = project ? isProperty(project) : false
  const hasSale = project ? canBuy(project) : false
  const hasRent = project ? canRent(project) : false
  const showBuy = project ? isBuyable(project) : false
  const showRent = project ? isRentable(project) : false
  const plot = project ? isPlot(project) : false

  const handleAddToCart = (type: InquiryType) => {
    if (project) addToCart(project, type)
  }

  if (!project) {
    return (
      <section className="pt-28 pb-20 text-center">
        <h1 className="font-oswald font-bold text-2xl text-dark-navy uppercase mb-4">
          Project Not Found
        </h1>
        <Link to="/projects" className="text-orange-accent hover:underline font-lato text-sm">
          Back to all projects
        </Link>
      </section>
    )
  }

  // WhatsApp link
  const whatsappNumber = '250784963589' // Without + or spaces
  const whatsappMessage = `Hello, I'm interested in your products. I want a website. Can we discuss?`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`


  const availabilityBadge =
    property && project.availability
      ? plot
        ? `Plot · ${getAvailabilityLabel(project.availability)}`
        : getAvailabilityLabel(project.availability)
      : 'Service Package'

  return (
    <>
      <section className="pt-24 md:pt-28 pb-10 bg-surface-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-orange-accent font-lato text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="relative overflow-hidden rounded-lg">
              <ImageGallery images={project.images} alt={project.alt} />
              <ListingMarketBadge listing={project} variant="ribbon" />
            </div>

            <div>
              <ListingMarketBadge listing={project} variant="pill" className="mb-3" />
              <span
                className={`inline-block text-xs font-oswald font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4 ${
                  project.availability === 'rent'
                    ? 'bg-brand-blue text-text-inverse'
                    : project.availability === 'both'
                      ? 'bg-dark-navy text-text-inverse'
                      : property
                        ? 'bg-orange-accent text-text-inverse'
                        : 'bg-brand-blue text-text-inverse'
                }`}
              >
                {availabilityBadge}
              </span>

              <h1 className="font-oswald font-bold text-3xl md:text-4xl text-dark-navy uppercase tracking-wide mb-2">
                {project.title}
              </h1>

              <div className="mb-4 space-y-1">
                {hasSale && (
                  <p
                    className={`font-oswald font-bold text-2xl md:text-3xl ${
                      isSold(project) ? 'text-text-muted line-through' : 'text-orange-accent'
                    }`}
                  >
                    {formatPrice(project.price)}
                    <span className="text-text-muted text-sm font-lato font-normal ml-2 no-underline">
                      {isSold(project) ? 'sold' : 'purchase price'}
                    </span>
                  </p>
                )}
                {hasRent && project.rentPrice && (
                  <p
                    className={`font-oswald font-bold ${
                      isRented(project) ? 'text-text-muted line-through' : 'text-brand-blue'
                    } ${hasSale && !isSold(project) ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'}`}
                  >
                    {formatRentPrice(project.rentPrice)}
                    <span className="text-text-muted text-sm font-lato font-normal ml-2 no-underline">
                      {isRented(project) ? 'rented' : 'monthly rent'}
                    </span>
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-text-secondary text-sm font-lato mb-5">
                <MapPin size={16} className="text-orange-accent flex-shrink-0" />
                {project.location}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-text-muted text-sm font-lato mb-6 pb-6 border-b border-border-light">
                {plot ? (
                  <>
                    <span className="flex items-center gap-1.5">
                      <LandPlot size={16} className="text-orange-accent" /> {getTypeLabel(project.type)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize size={16} className="text-orange-accent" />{' '}
                      {project.sqft.toLocaleString()} sqft land area
                    </span>
                  </>
                ) : (
                  <>
                    {project.bedrooms > 0 && (
                      <span className="flex items-center gap-1.5">
                        <Bed size={16} className="text-orange-accent" /> {project.bedrooms} bedrooms
                      </span>
                    )}
                    {project.bathrooms > 0 && (
                      <span className="flex items-center gap-1.5">
                        <Bath size={16} className="text-orange-accent" /> {project.bathrooms} bathrooms
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Maximize size={16} className="text-orange-accent" />{' '}
                      {project.sqft.toLocaleString()} sqft
                    </span>
                  </>
                )}
              </div>

              <p className="text-text-secondary font-lato text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <ul className="space-y-2 mb-8">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-text-secondary text-sm font-lato">
                    <span className="w-1.5 h-1.5 rounded-md bg-orange-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="space-y-4">
                <p className="font-oswald font-bold text-dark-navy uppercase text-sm tracking-wide">
                  {plot
                    ? 'Interested in this plot?'
                    : property
                      ? 'Interested in this property?'
                      : 'Ready to get started?'}
                </p>

                {property ? (
                  <div
                    className={`grid gap-3 ${
                      (showBuy && showRent) || (hasSale && hasRent)
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    {hasSale && (
                      showBuy ? (
                        <button
                          type="button"
                          onClick={() => handleAddToCart('buy')}
                          disabled={inCart && inquiryType === 'buy'}
                          className={`flex items-center justify-center gap-2 font-oswald font-bold uppercase text-sm tracking-widest px-6 py-3.5 rounded-md transition-all duration-300 ${
                            inCart && inquiryType === 'buy'
                              ? 'bg-green-600 text-text-inverse cursor-default'
                              : 'bg-orange-accent hover:bg-orange-accent-hover text-text-inverse hover:shadow-accent-glow hover:scale-[1.02]'
                          }`}
                        >
                          {inCart && inquiryType === 'buy' ? (
                            <>
                              <Check size={18} /> Added — Buy
                            </>
                          ) : (
                            <>
                              <ShoppingCart size={18} /> I Want to Buy
                            </>
                          )}
                        </button>
                      ) : (
                        <div className="flex items-center justify-center gap-2 font-oswald font-bold uppercase text-sm tracking-widest px-6 py-3.5 rounded-md bg-border-light text-text-muted cursor-not-allowed">
                          Sold
                        </div>
                      )
                    )}
                    {hasRent && (
                      showRent ? (
                        <button
                          type="button"
                          onClick={() => handleAddToCart('rent')}
                          disabled={inCart && inquiryType === 'rent'}
                          className={`flex items-center justify-center gap-2 font-oswald font-bold uppercase text-sm tracking-widest px-6 py-3.5 rounded-md transition-all duration-300 ${
                            inCart && inquiryType === 'rent'
                              ? 'bg-green-600 text-text-inverse cursor-default'
                              : 'bg-brand-blue hover:bg-brand-blue/90 text-text-inverse hover:scale-[1.02]'
                          }`}
                        >
                          {inCart && inquiryType === 'rent' ? (
                            <>
                              <Check size={18} /> Added — Rent
                            </>
                          ) : (
                            <>
                              <Key size={18} /> I Want to Rent
                            </>
                          )}
                        </button>
                      ) : (
                        <div className="flex items-center justify-center gap-2 font-oswald font-bold uppercase text-sm tracking-widest px-6 py-3.5 rounded-md bg-border-light text-text-muted cursor-not-allowed">
                          Rented
                        </div>
                      )
                    )}
                    {isUnavailable(project) && (
                      <p className="sm:col-span-2 text-text-secondary text-sm font-lato text-center">
                        This listing is no longer available. Contact us for similar properties.
                      </p>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleAddToCart('buy')}
                    disabled={inCart}
                    className={`w-full sm:w-auto flex items-center justify-center gap-2 font-oswald font-bold uppercase text-sm tracking-widest px-8 py-3.5 rounded-md transition-all duration-300 ${
                      inCart
                        ? 'bg-green-600 text-text-inverse cursor-default'
                        : 'bg-orange-accent hover:bg-orange-accent-hover text-text-inverse hover:shadow-accent-glow hover:scale-105'
                    }`}
                  >
                    {inCart ? (
                      <>
                        <Check size={18} /> Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={18} /> Add Package to Cart
                      </>
                    )}
                  </button>
                )}

                {/* TALK TO US - WhatsApp Link */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 font-oswald font-bold uppercase text-sm tracking-widest px-8 py-3.5 rounded-md border-2 border-dark-navy text-dark-navy hover:bg-dark-navy hover:text-text-inverse transition-all duration-300"
                >
                  <MessageCircle size={18} />
                  Talk to Us on WhatsApp
                </a>

                {inCart && (
                  <Link
                    to="/cart"
                    className="block text-center text-orange-accent hover:underline font-lato text-sm"
                  >
                    View cart &amp; request consultation →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}