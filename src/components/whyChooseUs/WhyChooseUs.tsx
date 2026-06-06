import type { ReactNode } from 'react'
import { HardHat, ShieldCheck, Clock } from 'lucide-react'
import AnimateOnScroll from '../ui/AnimateOnScroll'
import SectionBackground from '../ui/SectionBackground'
import { sectionBackgrounds } from '../../data/sectionBackgrounds'

type Reason = {
  icon: ReactNode
  iconColor: string
  borderColor: string
  title: string
  description: string
}

export default function WhyChooseUs() {
  const reasons: Reason[] = [
    {
      icon: <HardHat className="w-7 h-7 md:w-8 md:h-8" />,
      iconColor: 'text-orange-accent',
      borderColor: 'border-orange-accent',
      title: 'Expertise & Know-How',
      description: 'A qualified and experienced team serving clients across Rwanda.',
    },
    {
      icon: <ShieldCheck className="w-7 h-7 md:w-8 md:h-8" />,
      iconColor: 'text-brand-blue',
      borderColor: 'border-brand-blue',
      title: 'Guaranteed Quality',
      description: 'Meticulous workmanship and premium materials on every project.',
    },
    {
      icon: <Clock className="w-7 h-7 md:w-8 md:h-8" />,
      iconColor: 'text-brand-blue',
      borderColor: 'border-brand-blue',
      title: 'Deadlines Met',
      description: 'Projects delivered on time, every time — from Kigali to the provinces.',
    },
  ]

  return (
    <SectionBackground
      id="about"
      image={sectionBackgrounds.about}
      overlayClass="bg-dark-navy/90"
      className="relative z-0 w-full pt-28 pb-28 md:pt-36 md:pb-36 scroll-mt-20 md:scroll-mt-24"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="flex items-center justify-center mb-6 md:mb-8">
          <div className="h-px w-12 md:w-20 bg-border" />
          <h2 className="font-oswald font-bold text-xl md:text-3xl uppercase tracking-wider mx-4 md:mx-6 text-center">
            <span className="text-text-inverse">Why Choose</span>
            <span className="text-orange-accent mx-2">Batir Excellence</span>
            <span className="text-text-inverse">?</span>
          </h2>
          <div className="h-px w-12 md:w-20 bg-border" />
        </AnimateOnScroll>

        <AnimateOnScroll delay={80} className="text-center mb-6 md:mb-8">
          <p className="text-text-muted font-lato text-xs md:text-sm max-w-2xl mx-auto">
            Rwanda&apos;s trusted partner for construction, renovation, and real estate excellence.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 mb-6 md:mb-8">
          {reasons.map((reason, index) => (
            <AnimateOnScroll key={reason.title} delay={index * 120} variant="fade-up">
              <div className="relative z-30 h-full px-5 py-5 md:px-6 md:py-6 border border-border/70 rounded-lg text-center bg-dark-navy/40 backdrop-blur-sm hover:border-orange-accent/50 transition-colors duration-300">
                <div className="flex justify-center mb-3 md:mb-4">
                  <div
                    className={`w-12 h-12 md:w-14 md:h-14 rounded-full border-2 ${reason.borderColor} flex items-center justify-center ${reason.iconColor} transition-transform duration-300 hover:scale-110`}
                  >
                    {reason.icon}
                  </div>
                </div>

                <h3 className="font-oswald font-bold text-sm md:text-base text-text-inverse uppercase tracking-wide mb-2">
                  {reason.title}
                </h3>

                <p className="text-text-muted text-xs md:text-sm font-lato leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </SectionBackground>
  )
}
