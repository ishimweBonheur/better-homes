import { Link } from 'react-router-dom'
import { HouseIcon, PaintRollerIcon, ToolsIcon } from './ServiceIcons'

const services = [
  {
    icon: <HouseIcon />,
    title: 'Home Construction',
    subtitle: 'Custom new homes.',
    link: '/services/construction',
  },
  {
    icon: <ToolsIcon />,
    title: 'Renovation & Extension',
    subtitle: 'Complete renovation work.',
    link: '/services/renovation',
  },
  {
    icon: <PaintRollerIcon />,
    title: 'Renovation Work',
    subtitle: 'Layouts and renovations.',
    link: '/services/extension',
  },
]

export default function ServiceBar() {
  return (
    <div
      id="services"
      className="absolute bottom-0 left-0 right-0 z-20 translate-y-1/2 px-4 sm:px-6 lg:px-8 scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-surface-white/90 rounded-md shadow-service-card flex flex-col md:flex-row overflow-hidden">
          {services.map((service, index) => (
            <Link
              key={service.title}
              to={service.link}
              className={`
                flex-1 flex items-center gap-3 px-4 py-4 md:px-5 md:py-4
                hover:bg-surface-light/80 transition-colors duration-300
                ${index !== services.length - 1 ? 'border-r border-border-subtle' : ''}
              `}
            >
              <div className="flex-shrink-0 text-orange-accent">
                {service.icon}
              </div>
              <div className="flex flex-col">
                <h3 className="font-oswald font-bold text-dark-navy text-sm md:text-base tracking-wide">
                  {service.title}
                </h3>
                <p className="text-text-secondary text-xs font-light leading-snug">
                  {service.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}