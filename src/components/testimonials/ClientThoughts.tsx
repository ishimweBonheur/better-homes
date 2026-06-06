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
      overlayClass="bg-overlay-dark"
      className="relative z-10 w-full -mt-36 md:-mt-44 pt-16 md:pt-20 pb-14 md:pb-16 scroll-offset"
    >
      <div className="absolute top-16 right-16 w-48 h-48 deco-blur-accent-strong" />
      <div className="absolute bottom-10 left-10 w-64 h-64 deco-blur-blue-strong" />

      <div className="relative container-site">
        <AnimateOnScroll className="text-center mb-6 md:mb-8">
          <div className="section-header mb-2">
            <div className="section-header-line-accent-sm" />
            <span className="text-eyebrow">Testimonials</span>
            <div className="section-header-line-accent-sm" />
          </div>
          <h2 className="text-section-title text-text-inverse">Client Thoughts</h2>
          <p className="text-section-subtitle-muted max-w-xl mx-auto mt-1">
            Hear from clients who trusted us to bring their dreams to life.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {testimonials.map((item, index) => (
            <AnimateOnScroll key={item.id} delay={index * 80} variant="fade-up">
              <div className="relative z-10 h-full card-glass p-4 md:p-5 hover:border-orange-accent/40 transition-all duration-300 flex flex-col">
                <Quote size={18} className="text-orange-accent/50 mb-2 flex-shrink-0" />
                <p className="text-card-body text-text-muted flex-1 mb-2">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-2 pt-2 border-t border-glass-border">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0 ring-1 ring-orange-accent/30"
                  />
                  <div>
                    <p className="text-card-title text-text-inverse">{item.name}</p>
                    <p className="text-caption">{item.role}</p>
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
