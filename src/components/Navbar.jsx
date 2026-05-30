import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Work Details', to: '/work-details' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => setIsMenuOpen((prev) => !prev)

  const closeMenu = () => setIsMenuOpen(false)

  // Active link style helper — used for both desktop and mobile links
  const getLinkClass = ({ isActive }) =>
    [
      'transition-colors duration-200 font-medium',
      isActive
        ? 'text-gold border-b-2 border-gold'
        : 'text-white hover:text-gold',
    ].join(' ')

  const getMobileLinkClass = ({ isActive }) =>
    [
      'block px-4 py-3 min-h-[44px] text-base font-medium transition-colors duration-200',
      isActive
        ? 'text-gold bg-white/10'
        : 'text-white hover:text-gold hover:bg-white/10',
    ].join(' ')

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-dark-blue shadow-md"
      role="banner"
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16">
          {/* Brand / Logo */}
          <NavLink
            to="/"
            className="text-white text-xl font-bold tracking-wide hover:text-gold transition-colors duration-200 font-serif"
            onClick={closeMenu}
            aria-label="Lab Mechanic – go to home"
          >
            <span className="text-gold">G.V.</span> Ramesh
          </NavLink>

          {/* Desktop navigation links (hidden on mobile) */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={getLinkClass}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Hamburger button (visible on mobile only) */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded text-white hover:text-gold hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              /* X icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              /* Hamburger icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={[
            'md:hidden overflow-hidden transition-all duration-500 ease-in-out',
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
          ].join(' ')}
          aria-hidden={!isMenuOpen}
        >
          <ul className="pb-3 pt-1 border-t border-white/20" role="list">
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={getMobileLinkClass}
                  onClick={closeMenu}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
