// src/pages/WorkDetailsPage.jsx
// Displays the portfolio of completed repair work using GallerySection.
// Requirements: 5.1, 5.4, 5.5, 5.6

import GallerySection from '../components/GallerySection';
import ScrollReveal from '../components/ScrollReveal';
import { portfolioItems, equipmentCategories } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';
import { PAGE_META } from '../data/seoMeta';

function WorkDetailsPage() {
  usePageMeta(PAGE_META.workDetails.title, PAGE_META.workDetails.description);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-dark-blue mb-4">
          Work Details
        </h1>
        <p className="text-grey max-w-2xl mx-auto">
          Browse our portfolio of completed laboratory equipment repairs. Each entry showcases the problem identified, repair work performed, and final outcome.
        </p>
      </div>

      {/* Gallery Section with filtering and detail popup */}
      <ScrollReveal>
      <GallerySection
        portfolioItems={portfolioItems}
        categories={equipmentCategories}
      />
      </ScrollReveal>
    </section>
  );
}

export default WorkDetailsPage;
