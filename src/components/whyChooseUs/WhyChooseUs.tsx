import type { ReactNode } from 'react'
import { HardHat, ShieldCheck, Clock } from 'lucide-react'
import AnimateOnScroll from '../ui/AnimateOnScroll'

type Reason = {
  icon: ReactNode
  iconColor: string
  borderColor: string
  title: string
  description: string
}

const TEXTURE_BG =
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80'

export default function WhyChooseUs() {
  const reasons: Reason[] = [
    {
      icon: <HardHat className="w-7 h-7 md:w-8 md:h-8" />,
      iconColor: 'text-orange-accent',
      borderColor: 'border-orange-accent',
      title: 'Expertise & Know-How',
      description: 'A qualified and experienced team you can rely on.',
    },
    {
      icon: <ShieldCheck className="w-7 h-7 md:w-8 md:h-8" />,
      iconColor: 'text-brand-blue',
      borderColor: 'border-brand-blue',
      title: 'Guaranteed Quality',
      description: 'Meticulous workmanship and premium materials.',
    },
    {
      icon: <Clock className="w-7 h-7 md:w-8 md:h-8" />,
      iconColor: 'text-brand-blue',
      borderColor: 'border-brand-blue',
      title: 'Deadlines Met',
      description: 'Projects delivered on time, every time.',
    },
  ]

  return (
    <section
      id="about"
      className="relative z-0 w-full bg-dark-navy pt-28 pb-36 md:pt-36 md:pb-44 scroll-mt-20 md:scroll-mt-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.07] pointer-events-none"
        style={{ backgroundImage: `url('${TEXTURE_BG}')` }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="flex items-center justify-center mb-10 md:mb-14">
          <div className="h-px w-16 md:w-24 bg-border" />
          <h2 className="font-oswald font-bold text-2xl md:text-4xl lg:text-5xl uppercase tracking-wider mx-4 md:mx-6 text-center">
            <span className="text-text-inverse">Why Choose</span>
            <span className="text-orange-accent mx-2">Batir Excellence</span>
            <span className="text-text-inverse">?</span>
          </h2>
          <div className="h-px w-16 md:w-24 bg-border" />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {reasons.map((reason, index) => (
            <AnimateOnScroll key={reason.title} delay={index * 120} variant="fade-up">
              <div className="relative h-full px-6 py-8 md:px-8 md:py-10 border border-border/70 rounded-lg text-center bg-transparent hover:border-orange-accent/50 transition-colors duration-300">
                <div className="flex justify-center mb-5">
                  <div
                    className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-2 ${reason.borderColor} flex items-center justify-center ${reason.iconColor} transition-transform duration-300 hover:scale-110`}
                  >
                    {reason.icon}
                  </div>
                </div>

                <h3 className="font-oswald font-bold text-base md:text-lg text-text-inverse uppercase tracking-wide mb-3">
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
    </section>
  )
}
