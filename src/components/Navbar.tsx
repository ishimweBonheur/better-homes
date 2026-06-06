import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingCart, User, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `font-oswald uppercase text-xs lg:text-sm tracking-wider hover:text-orange-accent transition-colors ${
    isActive ? 'text-orange-accent' : ''
  }`

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const { user, isAuthenticated, logout } = useAuth()
  const { itemCount } = useCart()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  const useSolidNav = scrolled || !isHome
  const textColor = useSolidNav ? 'text-text-inverse' : 'text-white'
  const iconHover = 'hover:text-orange-accent'

  const closeMenu = () => setIsOpen(false)

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        useSolidNav
          ? 'bg-dark-navy/95 backdrop-blur-md border-b border-border-subtle shadow-lg'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link to="/" className="flex items-center space-x-1 flex-shrink-0" onClick={closeMenu}>
            <div className="text-lg sm:text-xl md:text-2xl font-bold font-oswald">
              <span className={`transition-colors duration-300 ${textColor}`}>BATIR</span>
              <span className="text-orange-accent ml-1 md:ml-2">EXCELLENCE</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-5 lg:space-x-7">
            <NavLink to="/" end className={({ isActive }) => `${navLinkClass({ isActive })} ${textColor}`}>
              Home
            </NavLink>
            <NavLink to="/services" className={({ isActive }) => `${navLinkClass({ isActive })} ${textColor}`}>
              Services
            </NavLink>
            <NavLink to="/projects" className={({ isActive }) => `${navLinkClass({ isActive })} ${textColor}`}>
              Projects
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `${navLinkClass({ isActive })} ${textColor}`}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `${navLinkClass({ isActive })} ${textColor}`}>
              Contact
            </NavLink>
          </div>

          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <Link
              to="/cart"
              className={`relative p-2 ${textColor} ${iconHover} transition-colors`}
              aria-label="Cart"
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-accent text-text-inverse text-[10px] font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <span className={`text-xs font-lato ${textColor} hidden lg:inline`}>
                  {user?.name}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className={`p-2 ${textColor} ${iconHover} transition-colors`}
                  aria-label="Sign out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className={`p-2 ${textColor} ${iconHover} transition-colors`}
                aria-label="Sign in"
              >
                <User size={20} />
              </Link>
            )}

            <Link
              to="/free-quote"
              className="bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald uppercase text-xs tracking-wide px-5 lg:px-6 py-2 lg:py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Free Quote
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <Link to="/cart" className={`relative p-2 ${textColor}`} onClick={closeMenu}>
              <ShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-accent text-text-inverse text-[10px] font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`transition-colors p-2 ${textColor} ${iconHover}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border bg-dark-navy/98">
            {[
              { to: '/', label: 'Home', end: true },
              { to: '/services', label: 'Services' },
              { to: '/projects', label: 'Projects' },
              { to: '/about', label: 'About Us' },
              { to: '/contact', label: 'Contact' },
            ].map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block px-4 py-2 font-oswald uppercase text-xs tracking-wide hover:text-orange-accent ${
                    isActive ? 'text-orange-accent' : 'text-text-inverse'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => { logout(); closeMenu() }}
                className="block w-full text-left px-4 py-2 text-text-inverse font-oswald uppercase text-xs tracking-wide hover:text-orange-accent"
              >
                Sign Out ({user?.name})
              </button>
            ) : (
              <NavLink
                to="/login"
                onClick={closeMenu}
                className="block px-4 py-2 text-text-inverse font-oswald uppercase text-xs tracking-wide hover:text-orange-accent"
              >
                Sign In
              </NavLink>
            )}

            <Link
              to="/free-quote"
              onClick={closeMenu}
              className="block text-center w-[calc(100%-32px)] mt-3 mx-4 bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald uppercase text-xs px-6 py-2 rounded-full transition-all"
            >
              Free Quote
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
