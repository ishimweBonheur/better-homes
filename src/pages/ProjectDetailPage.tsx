import { Link, useParams } from 'react-router-dom'
import { MapPin, Bed, Bath, Maximize, ShoppingCart, Check, ArrowLeft } from 'lucide-react'
import ImageGallery from '../components/projects/ImageGallery'
import { getProjectById, formatPrice } from '../data/projects'
import { useCart } from '../context/CartContext'

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const project = id ? getProjectById(id) : undefined
  const { addToCart, isInCart } = useCart()
  const inCart = project ? isInCart(project.id) : false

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
            <ImageGallery images={project.images} alt={project.alt} />

            <div>
              <span
                className={`inline-block text-xs font-oswald font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4 ${
                  project.status === 'for-sale'
                    ? 'bg-orange-accent text-text-inverse'
                    : 'bg-brand-blue text-text-inverse'
                }`}
              >
                {project.status === 'for-sale' ? 'For Sale' : 'Service Package'}
              </span>

              <h1 className="font-oswald font-bold text-3xl md:text-4xl text-dark-navy uppercase tracking-wide mb-2">
                {project.title}
              </h1>

              <p className="font-oswald font-bold text-orange-accent text-2xl md:text-3xl mb-4">
                {formatPrice(project.price)}
              </p>

              <div className="flex items-center gap-1.5 text-text-secondary text-sm font-lato mb-5">
                <MapPin size={16} className="text-orange-accent flex-shrink-0" />
                {project.location}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-text-muted text-sm font-lato mb-6 pb-6 border-b border-border-light">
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
              </div>

              <p className="text-text-secondary font-lato text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <ul className="space-y-2 mb-8">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-text-secondary text-sm font-lato">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => addToCart(project)}
                disabled={inCart}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 font-oswald font-bold uppercase text-sm tracking-widest px-8 py-3.5 rounded-full transition-all duration-300 ${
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
                    <ShoppingCart size={18} /> Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
