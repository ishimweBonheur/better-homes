import type { FormEvent } from 'react'
import {  HardHat, CheckCircle2,  } from 'lucide-react'
import AnimateOnScroll from '../ui/AnimateOnScroll'



// Construction worker image
const WORKER_AVATAR =
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'

export default function ContactUs() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <section
      id="contact"
      className="relative z-30 w-full bg-dark-navy overflow-hidden scroll-mt-20 md:scroll-mt-24"
    >
      {/* Decorative background elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-orange-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          
          {/* ===== LEFT: Avatar Card ===== */}
          <div className="relative order-2 lg:order-1 h-full">
            <AnimateOnScroll variant="slide-left" className="h-full">
              <div className="relative h-full rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10 group">
                {/* Image */}
                <img
                  src={WORKER_AVATAR}
                  alt="Construction worker in hard hat"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Decorative overlay layers */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-navy via-dark-navy/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-navy/20 to-transparent" />
                
                {/* Avatar badge - top right */}
                <div className="absolute top-4 right-4 bg-orange-accent/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  <HardHat className="w-5 h-5 text-white" />
                </div>
                
                {/* Avatar badge - trust badge */}
                <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 border border-white/20">
                  <span className="text-white text-xs font-oswald uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-accent" />
                    Trusted Expert
                  </span>
                </div>
                
                {/* Text overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-px w-8 bg-orange-accent" />
                    <span className="text-orange-accent text-xs font-oswald uppercase tracking-wider">Build with confidence</span>
                    <div className="h-px flex-1 bg-orange-accent/30" />
                  </div>
                  <h2 className="font-oswald font-bold text-3xl md:text-4xl lg:text-5xl uppercase tracking-wider text-text-inverse mb-2">
                    Contact Us
                  </h2>
                  <p className="text-text-inverse-muted text-sm md:text-base font-lato">
                    To discuss your project
                  </p>
                  
                  {/* Decorative line */}
                  <div className="mt-4 w-16 h-1 bg-orange-accent rounded-full" />
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          {/* ===== RIGHT: Contact Form ===== */}
          <div className="order-1 lg:order-2 h-full">
            <AnimateOnScroll variant="slide-right" delay={100} className="h-full">
              {/* White form card */}
              <div className="h-full bg-white rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.3)] p-6 sm:p-8 md:p-10 flex flex-col border border-white/10">
                {/* Form header with decoration */}
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-full bg-orange-accent/10 flex items-center justify-center">
                  </div>
                  <h3 className="font-oswald font-bold text-dark-navy text-2xl md:text-3xl uppercase tracking-wide">
                    Get In Touch
                  </h3>
                </div>
                <p className="text-gray-500 text-sm font-lato mb-6 md:mb-8 pl-13">
                  Fill out the form below and we'll get back to you shortly.
                </p>
                
                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 flex-1 flex flex-col">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="sr-only">Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Name"
                        required
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-lato text-dark-navy placeholder:text-gray-400 focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="sr-only">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Email"
                        required
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-lato text-dark-navy placeholder:text-gray-400 focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="sr-only">Telephone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Telephone"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-lato text-dark-navy placeholder:text-gray-400 focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 transition-all duration-300"
                    />
                  </div>

                  <div className="flex-1">
                    <label htmlFor="message" className="sr-only">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Your Message"
                      required
                      className="w-full h-full min-h-[120px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm font-lato text-dark-navy placeholder:text-gray-400 focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 transition-all duration-300 resize-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="bg-orange-accent hover:bg-orange-accent-hover text-white font-oswald font-bold uppercase text-sm tracking-widest px-10 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center gap-2"
                    >
                      Send
                    </button>
                  </div>
                </form>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>


    </section>
  )
}