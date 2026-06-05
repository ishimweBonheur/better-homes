import { Link } from 'react-router-dom'
import AnimateOnScroll from '../ui/AnimateOnScroll'
import { projectListings } from '../../data/projects'

const featured = projectListings.slice(0, 3)

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 w-full -mt-12 md:-mt-16 lg:-mt-20 pb-28 md:pb-32 scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-lg bg-surface-white border border-border-light shadow-[0_8px_40px_rgb(15_23_42_/_0.1)] overflow-hidden">
          <div className="px-6 pt-10 pb-12 md:px-10 md:pt-14 md:pb-16">
            <AnimateOnScroll className="flex items-center justify-center mb-2">
              <div className="h-px w-12 md:w-20 bg-border-light" />
              <h2 className="font-oswald font-bold text-2xl md:text-4xl lg:text-5xl uppercase tracking-wider mx-4 md:mx-6 text-center text-dark-navy">
                Our Projects
              </h2>
              <div className="h-px w-12 md:w-20 bg-border-light" />
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
              <p className="text-text-secondary text-sm md:text-base font-lato text-center mb-8 md:mb-12">
                Discover our recent projects.
              </p>
            </AnimateOnScroll>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-12">
              {featured.map((project, index) => (
                <AnimateOnScroll
                  key={project.id}
                  delay={index * 150}
                  variant="scale-in"
                  as="article"
                  className="group text-center"
                >
                  <Link to={`/projects/${project.id}`} className="block">
                    <div className="overflow-hidden rounded-sm mb-4">
                      <img
                        src={project.image}
                        alt={project.alt}
                        className="w-full h-48 sm:h-52 md:h-56 object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-oswald font-bold text-dark-navy text-sm md:text-base uppercase tracking-wide group-hover:text-orange-accent transition-colors">
                      {project.title}
                    </h3>
                  </Link>
                </AnimateOnScroll>
              ))}
            </div>

            <AnimateOnScroll delay={200} className="flex justify-center">
              <Link
                to="/projects"
                className="bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-sm tracking-widest px-10 py-3.5 rounded-full transition-all duration-300 hover:shadow-accent-glow hover:scale-105"
              >
                See All Projects
              </Link>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}
