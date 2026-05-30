import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import ScrollReveal from '../components/ScrollReveal'
import { BUSINESS } from '../data/constants'
import { equipmentCategories } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'
import { PAGE_META } from '../data/seoMeta'

function HomePage() {
  usePageMeta(PAGE_META.home.title, PAGE_META.home.description)

  return (
    <>
      <HeroSection />

      {/* Why Choose Us Section */}
      <ScrollReveal>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cream" aria-labelledby="why-choose-us-heading">
        <div className="max-w-6xl mx-auto">
          <h2 id="why-choose-us-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-dark-blue text-center section-heading mb-4">
            Why Choose Us
          </h2>
          <div className="divider-gold" aria-hidden="true"></div>
          <p className="text-grey text-center max-w-2xl mx-auto mb-14 text-lg">
            Decades of expertise, honest pricing, and a commitment to getting your equipment back to peak performance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUsItems.map((item, index) => (
              <div key={item.title} className="card-classic text-center p-8 rounded-xl">
                <div className="w-14 h-14 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-5 shadow-gold-glow">
                  <span className="text-dark-blue font-bold text-xl font-serif">{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-dark-blue mb-3 font-serif">{item.title}</h3>
                <p className="text-grey text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* Equipment Expertise Section */}
      <ScrollReveal>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="equipment-expertise-heading">
        <div className="max-w-6xl mx-auto">
          <h2 id="equipment-expertise-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-dark-blue text-center mb-4">
            Equipment Expertise
          </h2>
          <div className="divider-gold" aria-hidden="true"></div>
          <p className="text-grey text-center max-w-2xl mx-auto mb-14 text-lg">
            Specialized repair and maintenance across all major laboratory equipment categories.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {equipmentCategories.map((category) => (
              <div key={category} className="flex items-center gap-4 p-5 bg-cream rounded-xl border border-gray-100 hover:border-gold hover:shadow-classic transition-all duration-200 group">
                <span className="w-3 h-3 bg-gold rounded-full flex-shrink-0 group-hover:scale-125 transition-transform duration-200" aria-hidden="true"></span>
                <span className="text-dark-blue font-medium text-base">{category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* Experience Highlights Section */}
      <ScrollReveal>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-classic relative overflow-hidden" aria-labelledby="experience-highlights-heading">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(212,175,55,0.4) 1px, transparent 0)', backgroundSize: '30px 30px' }} aria-hidden="true" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 id="experience-highlights-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center mb-4">
            Experience Highlights
          </h2>
          <div className="w-16 h-1 bg-gradient-gold mx-auto mb-14 rounded-full" aria-hidden="true" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {experienceHighlights.map((item) => (
              <div key={item.label} className="p-8 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                <p className="text-5xl sm:text-6xl font-bold text-gold mb-3 font-serif">{item.count}</p>
                <p className="text-gray-300 text-lg font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* Customer Trust Section */}
      <ScrollReveal>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cream" aria-labelledby="customer-trust-heading">
        <div className="max-w-6xl mx-auto">
          <h2 id="customer-trust-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-dark-blue text-center mb-4">
            Customer Trust
          </h2>
          <div className="divider-gold" aria-hidden="true"></div>
          <p className="text-grey text-center max-w-2xl mx-auto mb-14 text-lg">
            Building lasting relationships through quality workmanship and dependable service.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {customerTrustItems.map((item) => (
              <div key={item.title} className="card-classic p-8 rounded-xl border-t-4 border-t-gold">
                <h3 className="text-lg font-bold text-dark-blue mb-3 font-serif">{item.title}</h3>
                <p className="text-grey text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* Quick Contact Banner */}
      <ScrollReveal>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-classic relative overflow-hidden" aria-labelledby="quick-contact-heading">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(212,175,55,0.4) 1px, transparent 0)', backgroundSize: '30px 30px' }} aria-hidden="true" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 id="quick-contact-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 font-serif">
            Need Equipment Repair?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Get in touch today for reliable laboratory equipment repair and maintenance services in {BUSINESS.city}. We respond within hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-gold text-dark-blue font-semibold rounded-lg hover:shadow-gold-glow transition-all duration-200 min-w-[200px] min-h-[44px] text-center tracking-wide"
            >
              Contact Us
            </Link>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-200 min-w-[200px] min-h-[44px] text-center tracking-wide"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
      </ScrollReveal>
    </>
  )
}

// Data for informational sections

const whyChooseUsItems = [
  {
    title: '30+ Years Experience',
    description: 'Three decades of hands-on expertise in laboratory equipment repair and maintenance across all major brands.',
  },
  {
    title: 'On-Site Service',
    description: 'We come to your location for inspection, repair, and maintenance — minimizing equipment downtime.',
  },
  {
    title: 'Affordable Pricing',
    description: 'Transparent and competitive pricing with no hidden charges. Quality service that fits your budget.',
  },
  {
    title: 'Reliable & Trusted',
    description: 'Trusted by schools, colleges, hospitals, and laboratories across Vijayawada and Andhra Pradesh.',
  },
]

const experienceHighlights = [
  {
    count: '30+',
    label: 'Years of Experience',
  },
  {
    count: '1000+',
    label: 'Equipment Units Repaired',
  },
  {
    count: '200+',
    label: 'Institutions Served',
  },
]

const customerTrustItems = [
  {
    title: 'Trusted by 200+ Institutions',
    description: 'Schools, colleges, hospitals, and research laboratories rely on our expertise for their equipment maintenance needs.',
  },
  {
    title: 'Service Guarantee',
    description: 'We stand behind our work with a service guarantee, ensuring your equipment performs reliably after every repair.',
  },
  {
    title: 'Prompt Response',
    description: 'Quick turnaround on service requests with same-day response for urgent equipment breakdowns.',
  },
]

export default HomePage
