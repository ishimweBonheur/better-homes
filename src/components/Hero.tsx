import { Link } from 'react-router-dom'
import heroImage from '../assets/hero.png'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[85vh] md:min-h-screen pt-20 flex items-center overflow-hidden pb-28 md:pb-36 scroll-mt-20 md:scroll-mt-24"
    >
      <img
        src={heroImage}
        alt="Construction professional reviewing blueprints on site"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 hero-gradient-overlay" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-xl">
          <h1 className="font-oswald font-bold uppercase leading-[1.1] text-text-inverse mb-5 md:mb-6">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wide">
              Construction &amp; Renovation
            </span>
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-orange-accent mt-2 md:mt-3 tracking-wider">
              Of Quality
            </span>
          </h1>

          <p className="text-text-inverse-muted text-base sm:text-lg md:text-xl font-lato font-light mb-8 md:mb-10 max-w-md leading-relaxed">
            Bring your projects to life with trusted experts.
          </p>

          <Link
            to="/free-quote"
            className="inline-block bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-sm sm:text-base tracking-widest px-8 sm:px-10 py-3.5 sm:py-4 rounded transition-colors duration-300"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  )
}
