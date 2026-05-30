import { Link } from 'react-router-dom'
import { BUSINESS } from '../data/constants'

function HeroSection() {
  const heading = 'Reliable Laboratory Equipment Repair & Maintenance Services'
  const subtitle =
    'Experienced Lab Mechanic providing trusted repair, servicing, maintenance, and troubleshooting support for laboratory and pharmacy equipment.'

  return (
    <section
      className="relative flex items-center justify-center min-h-screen md:h-screen w-full bg-dark-blue overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background image layer */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: "url('/assets/images/hero-bg.webp')",
        }}
        aria-hidden="true"
      />

      {/* Classic dark gradient overlay for elegant contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-dark-blue/90 via-dark-blue/75 to-dark-blue/90"
        aria-hidden="true"
      />

      {/* Subtle gold accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Classic decorative element */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="block w-12 h-px bg-gold" aria-hidden="true"></span>
          <span className="text-gold text-sm font-medium uppercase tracking-[0.2em]">Est. {new Date().getFullYear() - BUSINESS.yearsOfExperience}</span>
          <span className="block w-12 h-px bg-gold" aria-hidden="true"></span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight font-serif">
          {heading}
        </h1>

        <p className="text-lg sm:text-xl text-gray-200/90 mb-4 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        {/* Experience badge */}
        <p className="text-gold font-medium text-sm uppercase tracking-wider mb-10">
          {BUSINESS.yearsOfExperience}+ Years of Trusted Service in {BUSINESS.city}
        </p>

        {/* CTA Buttons with classic styling */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/services"
            className="inline-block px-10 py-4 bg-gold text-dark-blue font-bold rounded-lg hover:bg-gold-light hover:shadow-gold-glow transition-all duration-200 min-w-[200px] min-h-[44px] text-center uppercase tracking-wide text-sm"
          >
            View Services
          </Link>
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-transparent text-white font-bold rounded-lg border-2 border-white/30 hover:border-gold hover:text-gold transition-all duration-200 min-w-[200px] min-h-[44px] text-center uppercase tracking-wide text-sm"
          >
            Contact Now
          </Link>
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 hover:shadow-lg transition-all duration-200 min-w-[200px] min-h-[44px] text-center uppercase tracking-wide text-sm"
          >
            WhatsApp Support
          </a>
        </div>
      </div>

      {/* Bottom fade for smooth transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
    </section>
  )
}

export default HeroSection
