import AnimateOnScroll from '../ui/AnimateOnScroll'
import SectionBackground from '../ui/SectionBackground'
import { partners } from '../../data/partners'
import { sectionBackgrounds } from '../../data/sectionBackgrounds'

export function PartnersIntro() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-surface-white/95 backdrop-blur-sm shadow-section-card px-5 py-5 md:px-8 md:py-6 text-center">
        <AnimateOnScroll>
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-px flex-1 bg-orange-accent/50" />
            <span className="text-orange-accent text-xs font-oswald uppercase tracking-[0.25em] shrink-0">
              Collaborations
            </span>
            <div className="h-px flex-1 bg-orange-accent/50" />
          </div>
          <h2 className="font-oswald font-bold text-xl md:text-2xl uppercase tracking-wider text-dark-navy">
            Our Partners
          </h2>
        </AnimateOnScroll>
      </div>
    </div>
  )
}

export function PartnersMarquee() {
  const doubled = [...partners, ...partners]

  return (
    <SectionBackground
      image={sectionBackgrounds.partners}
      overlayClass="bg-surface-white/88"
      className="relative z-[5] w-full pt-24 md:pt-28 pb-8 md:pb-10 overflow-hidden"
    >
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-surface-white/88 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-surface-white/88 to-transparent z-10 pointer-events-none" />

        <div className="partners-track flex items-center gap-10 md:gap-16 w-max">
          {doubled.map((partner, index) => (
            <div
              key={`${partner.id}-${index}`}
              className={`flex-shrink-0 flex items-center justify-center w-32 h-16 md:w-40 md:h-20 border rounded-lg px-3 hover:border-orange-accent/40 hover:shadow-sm transition-all ${
                partner.logoOnDark
                  ? 'bg-dark-navy border-border/50'
                  : 'bg-surface-light border-border-light'
              }`}
            >
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                loading="lazy"
                decoding="async"
                className="max-h-12 md:max-h-14 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </SectionBackground>
  )
}

export default function PartnersBanner() {
  return (
    <>
      <PartnersIntro />
      <PartnersMarquee />
    </>
  )
}
