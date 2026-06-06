import { useState, type FormEvent } from 'react'
import {
  HardHat,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
} from 'lucide-react'
import AnimateOnScroll from '../ui/AnimateOnScroll'
import SectionBackground from '../ui/SectionBackground'
import { sectionBackgrounds } from '../../data/sectionBackgrounds'

const WORKER_AVATAR =
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['KG 7 Ave, Kacyiru', 'Kigali, Rwanda'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+250 788 123 456', 'Mon – Sat, 8am – 6pm CAT'],
    href: 'tel:+250788123456',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['contact@batir-excellence.rw', 'We reply within 24 hours'],
    href: 'mailto:contact@batir-excellence.rw',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Monday – Friday: 8:00 – 18:00', 'Saturday: 9:00 – 14:00'],
  },
]

const inputClass =
  'w-full bg-surface-input border border-border-light rounded-xl px-4 py-3.5 text-sm font-lato text-text-primary placeholder:text-text-muted focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 transition-all duration-300'

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <SectionBackground
      id="contact"
      image={sectionBackgrounds.contact}
      overlayClass="bg-dark-navy/88"
      className="relative z-30 w-full scroll-mt-20 md:scroll-mt-24"
    >
      <div className="absolute top-16 right-16 w-72 h-72 bg-orange-accent/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-blue/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-28">
        <AnimateOnScroll className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-orange-accent/50" />
            <span className="text-orange-accent text-xs font-oswald uppercase tracking-[0.25em]">
              Kigali, Rwanda
            </span>
            <div className="h-px w-12 bg-orange-accent/50" />
          </div>
          <h2 className="font-oswald font-bold text-3xl md:text-5xl uppercase tracking-wider text-text-inverse mb-3">
            Let&apos;s Build Together
          </h2>
          <p className="text-text-muted font-lato text-sm md:text-base max-w-xl mx-auto">
            Whether you need a new build, renovation, or property consultation — our team in Rwanda
            is ready to help.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 md:mb-14">
          {contactInfo.map((item, index) => (
            <AnimateOnScroll key={item.title} delay={index * 80} variant="fade-up">
              <div className="h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-orange-accent/40 transition-colors duration-300">
                <div className="w-10 h-10 rounded-full bg-orange-accent/15 flex items-center justify-center mb-3">
                  <item.icon size={18} className="text-orange-accent" />
                </div>
                <h3 className="font-oswald font-bold text-sm text-text-inverse uppercase tracking-wide mb-2">
                  {item.title}
                </h3>
                {item.lines.map((line) =>
                  item.href ? (
                    <a
                      key={line}
                      href={item.href}
                      className="block text-text-muted text-xs font-lato hover:text-orange-accent transition-colors"
                    >
                      {line}
                    </a>
                  ) : (
                    <p key={line} className="text-text-muted text-xs font-lato">
                      {line}
                    </p>
                  ),
                )}
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          <div className="relative order-2 lg:order-1 h-full">
            <AnimateOnScroll variant="slide-left" className="h-full">
              <div className="relative h-full min-h-[320px] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10 group">
                <img
                  src={WORKER_AVATAR}
                  alt="Construction professional on site in Rwanda"
                  className="w-full h-full min-h-[320px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-navy via-dark-navy/30 to-transparent" />

                <div className="absolute top-4 right-4 bg-orange-accent/90 backdrop-blur-sm rounded-full p-2.5 shadow-lg">
                  <HardHat className="w-5 h-5 text-text-inverse" />
                </div>

                <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/20">
                  <span className="text-text-inverse text-xs font-oswald uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-accent" />
                    Trusted in Rwanda
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-px w-8 bg-orange-accent" />
                    <span className="text-orange-accent text-xs font-oswald uppercase tracking-wider">
                      Build with confidence
                    </span>
                  </div>
                  <h3 className="font-oswald font-bold text-2xl md:text-3xl uppercase tracking-wider text-text-inverse">
                    Your Project Starts Here
                  </h3>
                  <div className="mt-3 w-16 h-1 bg-orange-accent rounded-full" />
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          <div className="order-1 lg:order-2 h-full">
            <AnimateOnScroll variant="slide-right" delay={100} className="h-full">
              <div className="h-full bg-surface-white rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.35)] p-6 sm:p-8 md:p-10 flex flex-col">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-11 h-11 rounded-full bg-orange-accent/10 flex items-center justify-center">
                    <MessageSquare size={20} className="text-orange-accent" />
                  </div>
                  <div>
                    <h3 className="font-oswald font-bold text-dark-navy text-2xl md:text-3xl uppercase tracking-wide">
                      Send a Message
                    </h3>
                    <p className="text-text-secondary text-xs font-lato">
                      We&apos;ll respond within one business day
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                    <CheckCircle2 size={48} className="text-orange-accent mb-4" />
                    <h4 className="font-oswald font-bold text-xl text-dark-navy uppercase mb-2">
                      Message Sent
                    </h4>
                    <p className="text-text-secondary text-sm font-lato max-w-xs">
                      Thank you for reaching out. Our Kigali team will contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 flex-1 flex flex-col mt-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-xs font-lato text-text-secondary mb-1.5">
                          Full Name
                        </label>
                        <input id="name" name="name" type="text" required className={inputClass} />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs font-lato text-text-secondary mb-1.5">
                          Email
                        </label>
                        <input id="email" name="email" type="email" required className={inputClass} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-xs font-lato text-text-secondary mb-1.5">
                          Phone (+250)
                        </label>
                        <input id="phone" name="phone" type="tel" placeholder="+250 ..." className={inputClass} />
                      </div>
                      <div>
                        <label htmlFor="service" className="block text-xs font-lato text-text-secondary mb-1.5">
                          Service Interest
                        </label>
                        <select id="service" name="service" className={inputClass}>
                          <option value="">Select a service</option>
                          <option value="construction">Construction</option>
                          <option value="renovation">Renovation</option>
                          <option value="extension">Extension</option>
                          <option value="consultation">Consultation</option>
                          <option value="property">Property Listing</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-xs font-lato text-text-secondary mb-1.5">
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="e.g. Kitchen renovation in Kigali"
                        className={inputClass}
                      />
                    </div>

                    <div className="flex-1">
                      <label htmlFor="message" className="block text-xs font-lato text-text-secondary mb-1.5">
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Tell us about your project, location in Rwanda, timeline, and budget..."
                        className={`${inputClass} resize-none min-h-[140px]`}
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-sm tracking-widest px-10 py-3.5 rounded-full transition-all duration-300 hover:shadow-accent-glow hover:scale-105 flex items-center gap-2"
                      >
                        <Send size={16} />
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </SectionBackground>
  )
}
