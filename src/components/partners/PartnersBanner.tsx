import AnimateOnScroll from '../ui/AnimateOnScroll'
import SectionBackground from '../ui/SectionBackground'
import { partners } from '../../data/partners'
import { sectionBackgrounds } from '../../data/sectionBackgrounds'

export function PartnersIntro() {
  return (
    <div className="container-site">
      <div className="card-overlap px-5 py-5 md:px-8 md:py-6 text-center">
        <AnimateOnScroll>
          <div className="section-header mb-2">
            <div className="section-header-line-accent" />
            <span className="text-eyebrow shrink-0">Collaborations</span>
            <div className="section-header-line-accent" />
          </div>
          <h2 className="text-section-title text-dark-navy">Our Partners</h2>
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
      overlayClass="bg-overlay-light-muted"
      className="relative z-5 w-full pt-24 md:pt-28 pb-8 md:pb-10 overflow-hidden"
    >
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-overlay-light-muted to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-overlay-light-muted to-transparent z-10 pointer-events-none" />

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
