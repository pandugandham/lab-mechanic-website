// src/components/AboutSection.jsx
// Reusable section block with heading and content for the About Page
// Requirements: 3.5

function AboutSection({ title, children, icon, className = '' }) {
  return (
    <section className={`py-12 px-4 ${className}`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          {icon && (
            <span className="text-gold" aria-hidden="true">
              {icon}
            </span>
          )}
          <h2 className="text-2xl md:text-3xl font-bold text-dark-blue">{title}</h2>
        </div>
        <div className="text-grey leading-relaxed space-y-4">
          {children}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
