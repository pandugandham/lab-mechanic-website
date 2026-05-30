// src/pages/ServicesPage.jsx
// Displays all service categories as ServiceCard components and additional services
// Requirements: 4.1–4.9, 10.1, 10.2, 10.3, 11.3

import ServiceCard from '../components/ServiceCard'
import ScrollReveal from '../components/ScrollReveal'
import { services, additionalServices } from '../data/services'
import { usePageMeta } from '../hooks/usePageMeta'
import { PAGE_META } from '../data/seoMeta'

function ServicesPage() {
  usePageMeta(PAGE_META.services.title, PAGE_META.services.description)

  return (
    <main className="bg-cream min-h-screen">
      {/* Page header */}
      <section className="bg-gradient-classic text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(212,175,55,0.4) 1px, transparent 0)', backgroundSize: '30px 30px' }} aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-serif">Our Services</h1>
          <div className="w-16 h-1 bg-gradient-gold mx-auto mb-6 rounded-full" aria-hidden="true" />
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            Professional repair, maintenance, and servicing for all types of laboratory and pharmacy equipment.
          </p>
        </div>
      </section>

      {/* Service cards grid */}
      <ScrollReveal>
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
              image={service.image}
              tasks={service.tasks}
            />
          ))}
        </div>
      </section>
      </ScrollReveal>

      {/* Additional services section */}
      <ScrollReveal>
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-dark-blue mb-6">Additional Services</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalServices.map((service) => (
              <li key={service} className="flex items-center gap-3 text-gray-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5 shrink-0 text-gold"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      </ScrollReveal>
    </main>
  )
}

export default ServicesPage
