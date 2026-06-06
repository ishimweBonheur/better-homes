import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { services } from '../data/services'
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from './ui/SocialIcons'
import Logo from './ui/Logo'

const socialLinks = [
  { href: 'https://facebook.com', label: 'Facebook', icon: FacebookIcon },
  { href: 'https://instagram.com', label: 'Instagram', icon: InstagramIcon },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: LinkedInIcon },
  { href: 'https://youtube.com', label: 'YouTube', icon: YouTubeIcon },
]

export default function Footer() {
  return (
    <footer className="w-full bg-dark-navy border-t border-border">
      <div className="container-site">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 py-12 md:py-16">
          <div className="flex flex-col">
            <Logo linkToHome size="xl" className="mb-4" />
            <p className="text-card-body text-text-muted leading-relaxed">
              Your trusted partner for construction and renovation across Rwanda.
            </p>
          </div>

          <div>
            <h4 className="text-card-title text-text-inverse mb-3 md:mb-4">
              Social Media
            </h4>
            <ul className="space-y-2 md:space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-text-muted hover:text-orange-accent transition-colors text-xs md:text-sm font-lato"
                  >
                    <link.icon size={16} className="flex-shrink-0 text-orange-accent/80" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-card-title text-text-inverse mb-3 md:mb-4">
              Services
            </h4>
            <ul className="space-y-2 md:space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-text-muted hover:text-orange-accent transition-colors text-xs md:text-sm font-lato"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-card-title text-text-inverse mb-3 md:mb-4">
              Contact
            </h4>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start gap-2 md:gap-3">
                <MapPin size={16} className="text-orange-accent mt-1 flex-shrink-0" />
                <p className="text-text-muted text-xs md:text-sm font-lato leading-tight">
                  KG 7 Ave, Kacyiru<br />
                  Kigali, Rwanda
                </p>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <Phone size={16} className="text-orange-accent flex-shrink-0" />
                <a href="tel:+250788123456" className="text-text-muted hover:text-orange-accent transition-colors text-xs md:text-sm font-lato">
                  +250 788 123 456
                </a>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <Mail size={16} className="text-orange-accent flex-shrink-0" />
                <a href="mailto:contact@better-homes.rw" className="text-text-muted hover:text-orange-accent transition-colors text-xs md:text-sm font-lato">
                  contact@better-homes.rw
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border py-6 md:py-8">
          <div className="flex justify-between items-center flex-col md:flex-row gap-4">
            <p className="text-text-muted text-xs md:text-sm font-lato">
              © 2024 Better Homes. All rights reserved.
            </p>
            <div className="flex gap-4 md:gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-orange-accent transition-colors"
                  aria-label={link.label}
                >
                  <link.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
