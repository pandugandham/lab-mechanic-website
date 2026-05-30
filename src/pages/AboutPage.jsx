// src/pages/AboutPage.jsx
// About Page with four visually distinct sections: Experience, Mission, Work Approach, Service Commitment
// Requirements: 3.1, 3.2, 3.3, 3.4, 3.5

import AboutSection from '../components/AboutSection'
import ScrollReveal from '../components/ScrollReveal'
import { BUSINESS } from '../data/constants'
import { usePageMeta } from '../hooks/usePageMeta'
import { PAGE_META } from '../data/seoMeta'

function AboutPage() {
  usePageMeta(PAGE_META.about.title, PAGE_META.about.description)

  return (
    <div>
      {/* Page Header with background image */}
      <div className="relative bg-dark-blue text-white py-20 px-4 text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/assets/images/mircosope_background.webp')" }}
          aria-hidden="true"
        />
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="block w-10 h-px bg-gold" aria-hidden="true"></span>
            <span className="text-gold text-xs font-medium uppercase tracking-[0.2em]">About Us</span>
            <span className="block w-10 h-px bg-gold" aria-hidden="true"></span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-serif">About {BUSINESS.name}</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            Trusted laboratory equipment repair specialist with decades of hands-on experience
          serving educational and healthcare institutions.
        </p>
        </div>
      </div>

      {/* Experience Section */}
      <ScrollReveal>
      <AboutSection
        title="Experience & Expertise"
        className="bg-white border-b border-gray-100"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
            <path fillRule="evenodd" d="M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75a24.726 24.726 0 0 1-7.814-1.259c-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5z" clipRule="evenodd" />
            <path d="M3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4z" />
          </svg>
        }
      >
        <p>
          With <strong className="text-dark-blue">{BUSINESS.yearsOfExperience} years of experience</strong> in
          laboratory equipment repair and maintenance, {BUSINESS.name} has built a reputation for
          reliable, high-quality service across Vijayawada and surrounding regions.
        </p>
        <p>
          <strong className="text-dark-blue">Areas of specialization</strong> include repair, servicing,
          maintenance, calibration, and troubleshooting of a wide range of laboratory and pharmacy equipment
          — from microscopes and hot air ovens to pH meters, incubators, and electrical balances.
        </p>
        <p>
          <strong className="text-dark-blue">Institutions served:</strong> schools, colleges, hospitals,
          laboratories, and pharmacy institutions trust {BUSINESS.name} for dependable equipment care
          that keeps their operations running smoothly.
        </p>
      </AboutSection>
      </ScrollReveal>

      {/* Mission Statement Section */}
      <ScrollReveal>
      <AboutSection
        title="Our Mission"
        className="bg-gray-50 border-b border-gray-100"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
            <path fillRule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5zM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5zM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15z" clipRule="evenodd" />
          </svg>
        }
      >
        <p>
          Our mission is to provide <strong className="text-dark-blue">quality repair, maintenance, and
          servicing</strong> of laboratory equipment that institutions can depend on. We believe every
          piece of lab equipment deserves expert attention to ensure accurate results and safe operation.
        </p>
        <p>
          We are committed to extending the life of your laboratory instruments through careful,
          professional repair work — reducing downtime and helping institutions maintain their
          research and educational standards without interruption.
        </p>
      </AboutSection>
      </ScrollReveal>

      {/* Work Approach Section */}
      <ScrollReveal>
      <AboutSection
        title="Our Work Approach"
        className="bg-white border-b border-gray-100"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
            <path fillRule="evenodd" d="M12 6.75a5.25 5.25 0 0 1 6.775-5.025.75.75 0 0 1 .313 1.248l-3.32 3.319c.063.475.276.934.641 1.299.365.365.824.578 1.3.64l3.318-3.319a.75.75 0 0 1 1.248.313 5.25 5.25 0 0 1-5.472 6.756c-1.018-.086-1.87.1-2.309.634L7.344 21.3A3.298 3.298 0 1 1 2.7 16.657l8.684-7.151c.533-.44.72-1.291.634-2.309A5.342 5.342 0 0 1 12 6.75zM4.117 19.125a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008z" clipRule="evenodd" />
          </svg>
        }
      >
        <p className="mb-4">
          Every repair job follows a systematic methodology to ensure thorough, reliable results:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-dark-blue text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center">1</span>
              <h3 className="font-semibold text-dark-blue">Inspection</h3>
            </div>
            <p className="text-sm text-grey">
              Thorough physical and functional examination of the equipment to identify visible damage,
              wear, and operational issues.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-dark-blue text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center">2</span>
              <h3 className="font-semibold text-dark-blue">Diagnosis</h3>
            </div>
            <p className="text-sm text-grey">
              Systematic testing and analysis to pinpoint the root cause of malfunction, using
              experience-backed troubleshooting techniques.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-dark-blue text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center">3</span>
              <h3 className="font-semibold text-dark-blue">Repair</h3>
            </div>
            <p className="text-sm text-grey">
              Precise repair work addressing the identified issues — replacing damaged parts,
              recalibrating components, and restoring full functionality.
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-dark-blue text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center">4</span>
              <h3 className="font-semibold text-dark-blue">Verification</h3>
            </div>
            <p className="text-sm text-grey">
              Comprehensive testing after repair to confirm the equipment operates within specifications
              and meets quality standards before handover.
            </p>
          </div>
        </div>
      </AboutSection>
      </ScrollReveal>

      {/* Service Commitment Section */}
      <ScrollReveal>
      <AboutSection
        title="Our Service Commitment"
        className="bg-gray-50"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
            <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25z" clipRule="evenodd" />
          </svg>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="text-gold mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 mx-auto">
                <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="font-semibold text-dark-blue mb-2">Reliability</h3>
            <p className="text-sm text-grey">
              Consistent, dependable service you can count on. Every repair is done right the first time
              with attention to detail and quality workmanship.
            </p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="text-gold mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 mx-auto">
                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="font-semibold text-dark-blue mb-2">On-Time Service</h3>
            <p className="text-sm text-grey">
              We respect your time and schedules. Repairs are completed within agreed timelines so your
              institution can resume operations without unnecessary delays.
            </p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="text-gold mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 mx-auto">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001z" />
              </svg>
            </div>
            <h3 className="font-semibold text-dark-blue mb-2">Customer Satisfaction</h3>
            <p className="text-sm text-grey">
              Your satisfaction is our priority. We stand behind our work with service guarantees and
              follow-up support to ensure complete peace of mind.
            </p>
          </div>
        </div>
      </AboutSection>
      </ScrollReveal>
    </div>
  )
}

export default AboutPage
