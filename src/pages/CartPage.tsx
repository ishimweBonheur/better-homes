import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatPrice, formatRentPrice, getListingPrice, isProperty } from '../data/projects'

export default function CartPage() {
  const { items, total, removeFromCart, updateQuantity, clearCart } = useCart()
  const { isAuthenticated } = useAuth()

  return (
    <>
      <PageHero title="Your Cart" subtitle="Review saved properties and service packages." dark={false} />

      <section className="py-16 md:py-24 bg-surface-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag size={48} className="mx-auto text-text-muted mb-4" />
              <p className="text-text-secondary font-lato mb-6">Your cart is empty.</p>
              <Link
                to="/projects"
                className="btn-primary rounded-full text-xs px-8 py-3"
              >
                Browse Projects
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-8">
                {items.map(({ listing, quantity, inquiryType }) => (
                  <div
                    key={listing.id}
                    className="flex flex-col sm:flex-row gap-4 bg-surface-white border border-border-light rounded-lg p-4 md:p-5 shadow-sm"
                  >
                    <img
                      src={listing.image}
                      alt={listing.alt}
                      className="w-full sm:w-32 h-24 object-cover rounded-md flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-oswald font-bold text-dark-navy uppercase tracking-wide">
                        {listing.title}
                      </h3>
                      <p className="text-text-secondary text-xs font-lato mt-1">{listing.location}</p>
                      <span
                        className={`inline-block mt-2 text-[0.65rem] font-oswald font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${
                          inquiryType === 'rent'
                            ? 'bg-brand-blue/15 text-brand-blue'
                            : 'bg-orange-accent/15 text-orange-accent'
                        }`}
                      >
                        {isProperty(listing)
                          ? inquiryType === 'rent'
                            ? 'Interested in Renting'
                            : 'Interested in Buying'
                          : 'Service Package'}
                      </span>
                      <p className="font-oswald font-bold text-orange-accent mt-2">
                        {inquiryType === 'rent' && listing.rentPrice
                          ? formatRentPrice(getListingPrice(listing, inquiryType))
                          : formatPrice(getListingPrice(listing, inquiryType))}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:justify-between">
                      <div className="flex items-center gap-2 border border-border-light rounded-full">
                        <button
                          type="button"
                          onClick={() => updateQuantity(listing.id, quantity - 1)}
                          disabled={quantity <= 1}
                          className="p-2 text-text-secondary hover:text-orange-accent disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-oswald font-bold text-sm w-6 text-center">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(listing.id, quantity + 1)}
                          className="p-2 text-text-secondary hover:text-orange-accent"
                          aria-label="Increase quantity"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(listing.id)}
                        className="p-2 text-text-muted hover:text-error transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-surface-white border border-border-light rounded-lg p-6 md:p-8 shadow-md">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-oswald font-bold text-dark-navy uppercase tracking-wide text-lg">
                    Total
                  </span>
                  <span className="font-oswald font-bold text-orange-accent text-2xl">
                    {formatPrice(total)}
                  </span>
                </div>

                {!isAuthenticated && (
                  <p className="text-text-secondary text-sm font-lato mb-4 bg-surface-light rounded-md px-4 py-3">
                    <Link to="/login" className="text-orange-accent font-bold hover:underline">Sign in</Link>
                    {' '}or{' '}
                    <Link to="/register" className="text-orange-accent font-bold hover:underline">create an account</Link>
                    {' '}to save your inquiry and track responses.
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/free-quote"
                    className="flex-1 text-center btn-primary rounded-full text-xs px-6 py-3.5"
                  >
                    Request Consultation
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-card-title text-text-secondary hover:text-error px-6 py-3.5 transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
