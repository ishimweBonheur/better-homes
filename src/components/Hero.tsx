import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import heroImage from '../assets/hero.png'
import { useMouseParallax } from '../hooks/useMouseParallax'

export default function Hero() {
  const { ref, getParallaxStyle } = useMouseParallax()

  return (
    <section
      ref={ref}
      id="home"
      className="relative w-full min-h-[85vh] md:min-h-screen pt-20 flex items-center overflow-hidden pb-28 md:pb-36 scroll-mt-20 md:scroll-mt-24"
    >
      {/* === BACKGROUND IMAGE === */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        animate={{
          x: getParallaxStyle(30).transform.split('(')[1].split('px')[0],
          y: getParallaxStyle(30).transform.split(',')[1].split('px')[0],
        }}
        transition={{
          type: 'spring',
          stiffness: 60,
          damping: 30,
          mass: 0.5,
        }}
      >
        <img
          src={heroImage}
          alt="Construction professional reviewing blueprints on site"
          className="w-full h-full object-cover object-center scale-110"
        />
      </motion.div>

      {/* === DARK OVERLAY === */}
      <motion.div
        className="absolute inset-0 hero-gradient-overlay"
        animate={{
          x: getParallaxStyle(10).transform.split('(')[1].split('px')[0],
          y: getParallaxStyle(10).transform.split(',')[1].split('px')[0],
        }}
        transition={{
          type: 'spring',
          stiffness: 60,
          damping: 30,
          mass: 0.5,
        }}
      />

      {/* === FLOATING DECORATIONS === */}
      <motion.div
        className="absolute top-1/4 right-[10%] w-48 h-48 md:w-72 md:h-72 rounded-full bg-orange-accent/10 blur-3xl pointer-events-none"
        animate={{
          x: getParallaxStyle(40).transform.split('(')[1].split('px')[0],
          y: getParallaxStyle(40).transform.split(',')[1].split('px')[0],
        }}
        transition={{
          type: 'spring',
          stiffness: 40,
          damping: 25,
          mass: 0.8,
        }}
      />

      <motion.div
        className="absolute bottom-1/3 left-[5%] w-64 h-64 rounded-full bg-brand-blue/10 blur-3xl pointer-events-none"
        animate={{
          x: getParallaxStyle(-30).transform.split('(')[1].split('px')[0],
          y: getParallaxStyle(-30).transform.split(',')[1].split('px')[0],
        }}
        transition={{
          type: 'spring',
          stiffness: 40,
          damping: 25,
          mass: 0.8,
        }}
      />

      {/* === CONTENT === */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          className="max-w-xl"
          animate={{
            x: getParallaxStyle(18).transform.split('(')[1].split('px')[0],
            y: getParallaxStyle(18).transform.split(',')[1].split('px')[0],
          }}
          transition={{
            type: 'spring',
            stiffness: 60,
            damping: 30,
            mass: 0.5,
          }}
        >
          <motion.p
            className="font-oswald uppercase text-xs md:text-sm tracking-[0.3em] text-orange-accent mb-4"
            animate={{
              x: getParallaxStyle(12).transform.split('(')[1].split('px')[0],
              y: getParallaxStyle(12).transform.split(',')[1].split('px')[0],
            }}
            transition={{
              type: 'spring',
              stiffness: 60,
              damping: 30,
              mass: 0.5,
            }}
          >
            Kigali, Rwanda
          </motion.p>

          <motion.h1
            className="font-oswald font-bold uppercase leading-[1.1] text-text-inverse mb-5 md:mb-6"
            animate={{
              x: getParallaxStyle(22).transform.split('(')[1].split('px')[0],
              y: getParallaxStyle(22).transform.split(',')[1].split('px')[0],
            }}
            transition={{
              type: 'spring',
              stiffness: 60,
              damping: 30,
              mass: 0.5,
            }}
          >
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wide">
              Construction &amp; Renovation
            </span>
            <motion.span
              className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-orange-accent mt-2 md:mt-3 tracking-wider"
              animate={{
                x: getParallaxStyle(26).transform.split('(')[1].split('px')[0],
                y: getParallaxStyle(26).transform.split(',')[1].split('px')[0],
              }}
              transition={{
                type: 'spring',
                stiffness: 60,
                damping: 30,
                mass: 0.5,
              }}
            >
              Of Quality
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-text-inverse-muted text-base sm:text-lg md:text-xl font-lato font-light mb-8 md:mb-10 max-w-md leading-relaxed"
            animate={{
              x: getParallaxStyle(20).transform.split('(')[1].split('px')[0],
              y: getParallaxStyle(20).transform.split(',')[1].split('px')[0],
            }}
            transition={{
              type: 'spring',
              stiffness: 60,
              damping: 30,
              mass: 0.5,
            }}
          >
            Bring your projects to life with trusted experts across Rwanda.
          </motion.p>

          <motion.div
            animate={{
              x: getParallaxStyle(24).transform.split('(')[1].split('px')[0],
              y: getParallaxStyle(24).transform.split(',')[1].split('px')[0],
            }}
            transition={{
              type: 'spring',
              stiffness: 60,
              damping: 30,
              mass: 0.5,
            }}
          >
            <Link
              to="/free-quote"
              className="inline-block bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-sm sm:text-base tracking-widest px-8 sm:px-10 py-3.5 sm:py-4 rounded transition-all duration-300 hover:shadow-accent-glow hover:scale-105"
            >
              Request a Quote
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}