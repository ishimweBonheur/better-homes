import { Quote } from 'lucide-react'
import AnimateOnScroll from '../ui/AnimateOnScroll'
import SectionBackground from '../ui/SectionBackground'
import { testimonials } from '../../data/testimonials'
import { sectionBackgrounds } from '../../data/sectionBackgrounds'

export default function ClientThoughts() {
  return (
    <SectionBackground
      id="testimonials"
      image={sectionBackgrounds.testimonials}
      overlayClass="bg-dark-navy/90"
      className="relative z-10 w-full -mt-36 md:-mt-44 pt-16 md:pt-20 pb-14 md:pb-16 scroll-mt-20 md:scroll-mt-24"
    >
      <div className="absolute top-16 right-16 w-48 h-48 bg-orange-accent/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-brand-blue/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="text-center mb-6 md:mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-8 bg-orange-accent/50" />
            <span className="text-orange-accent text-xs font-oswald uppercase tracking-[0.2em]">
              Testimonials
            </span>
            <div className="h-px w-8 bg-orange-accent/50" />
          </div>
          <h2 className="font-oswald font-bold text-2xl md:text-3xl uppercase tracking-wider text-text-inverse">
            Client Thoughts
          </h2>
          <p className="text-text-muted font-lato text-xs max-w-xl mx-auto mt-1">
            Hear from clients who trusted us to bring their dreams to life.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {testimonials.map((item, index) => (
            <AnimateOnScroll key={item.id} delay={index * 80} variant="fade-up">
              <div className="relative z-10 h-full bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-4 md:p-5 hover:border-orange-accent/40 transition-all duration-300 flex flex-col">
                <Quote size={18} className="text-orange-accent/50 mb-2 flex-shrink-0" />
                <p className="text-text-muted font-lato text-xs leading-relaxed flex-1 mb-2">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-1 ring-orange-accent/30"
                  />
                  <div>
                    <p className="font-oswald font-bold text-xs text-text-inverse uppercase tracking-wide">
                      {item.name}
                    </p>
                    <p className="text-text-muted text-[10px] font-lato">{item.role}</p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </SectionBackground>
  )
}