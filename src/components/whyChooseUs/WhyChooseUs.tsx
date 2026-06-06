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
      icon: <HardHat className="w-6 h-6 md:w-7 md:h-7" />,
      iconColor: 'text-orange-accent',
      borderColor: 'border-orange-accent',
      title: 'Expertise & Know-How',
      description: 'Qualified team serving clients across Rwanda.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 md:w-7 md:h-7" />,
      iconColor: 'text-brand-blue',
      borderColor: 'border-brand-blue',
      title: 'Guaranteed Quality',
      description: 'Meticulous workmanship and premium materials.',
    },
    {
      icon: <Clock className="w-6 h-6 md:w-7 md:h-7" />,
      iconColor: 'text-brand-blue',
      borderColor: 'border-brand-blue',
      title: 'Deadlines Met',
      description: 'Projects delivered on time, every time.',
    },
  ]

  return (
    <SectionBackground
      id="about"
      image={sectionBackgrounds.about}
      overlayClass="bg-overlay-dark"
      className="relative z-0 w-full pt-16 pb-16 md:pt-20 md:pb-20 scroll-offset"
    >
      <div className="relative container-site">
        <AnimateOnScroll className="section-header">
          <div className="section-header-line-dark" />
          <h2 className="text-section-title text-center">
            <span className="text-text-inverse">Why Choose</span>
            <span className="text-orange-accent mx-1">better homes Rwanda</span>
            <span className="text-text-inverse">?</span>
          </h2>
          <div className="section-header-line-dark" />
        </AnimateOnScroll>

        <AnimateOnScroll delay={80} className="text-center mb-4 md:mb-5">
          <p className="text-section-subtitle-muted max-w-2xl mx-auto">
            Rwanda&apos;s trusted partner for construction and renovation.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-3">
          {reasons.map((reason, index) => (
            <AnimateOnScroll key={reason.title} delay={index * 100} variant="fade-up">
              <div className="card-feature">
                <div className="flex justify-center mb-2 md:mb-3">
                  <div
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-2 ${reason.borderColor} flex items-center justify-center ${reason.iconColor}`}
                  >
                    {reason.icon}
                  </div>
                </div>

                <h3 className="text-card-title text-text-inverse mb-1">{reason.title}</h3>

                <p className="text-card-body text-text-muted">{reason.description}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </SectionBackground>
  )
}
