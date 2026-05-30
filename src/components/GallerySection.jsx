// src/components/GallerySection.jsx
// Displays a filterable portfolio gallery with category buttons and expandable detail popup.
// Requirements: 5.1, 5.4, 5.5, 5.6, 5.7

import { useState, useRef, useEffect, useCallback } from 'react';
import WorkCard from './WorkCard';

function GallerySection({ portfolioItems, categories }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCard, setSelectedCard] = useState(null);
  const galleryRef = useRef(null);
  const popupRef = useRef(null);
  const triggerRef = useRef(null);

  const filteredItems =
    activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const handleCardClick = (item, event) => {
    if (event && event.currentTarget) {
      triggerRef.current = event.currentTarget;
    }
    setSelectedCard(item);
  };

  const dismissPopup = useCallback(() => {
    setSelectedCard(null);
    // Return focus to the gallery or the triggering card
    if (triggerRef.current) {
      triggerRef.current.focus();
    } else if (galleryRef.current) {
      galleryRef.current.focus();
    }
  }, []);

  // Close popup on Escape key
  useEffect(() => {
    if (!selectedCard) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        dismissPopup();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedCard, dismissPopup]);

  // Close popup on outside click
  const handleOverlayClick = (e) => {
    if (popupRef.current && !popupRef.current.contains(e.target)) {
      dismissPopup();
    }
  };

  return (
    <section ref={galleryRef} tabIndex={-1} aria-label="Work portfolio gallery">
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center" role="group" aria-label="Filter by equipment category">
        <FilterButton
          label="All"
          isActive={activeFilter === 'All'}
          onClick={() => setActiveFilter('All')}
        />
        {categories.map((category) => (
          <FilterButton
            key={category}
            label={category}
            isActive={activeFilter === category}
            onClick={() => setActiveFilter(category)}
          />
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="transition-all duration-[400ms] ease-in-out"
          >
            <WorkCard
              {...item}
              onClick={(e) => handleCardClick(item, e)}
            />
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <p className="text-center text-grey mt-8">No portfolio entries found for this category.</p>
      )}

      {/* Detail Popup Overlay */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={handleOverlayClick}
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${selectedCard.equipmentName}`}
        >
          <DetailPopup
            item={selectedCard}
            onClose={dismissPopup}
            popupRef={popupRef}
          />
        </div>
      )}
    </section>
  );
}

function FilterButton({ label, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 min-h-[44px] rounded-full text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-dark-blue text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
      aria-pressed={isActive}
    >
      {label}
    </button>
  );
}

function DetailPopup({ item, onClose, popupRef }) {
  // Focus the close button when popup opens
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <div
      ref={popupRef}
      className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative"
    >
      {/* Close Button */}
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200 text-gray-600"
        aria-label="Close details"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
        </svg>
      </button>

      {/* Equipment Name */}
      <h2 className="text-xl font-bold text-dark-blue mb-1 pr-10">{item.equipmentName}</h2>

      {/* Category Badge */}
      <span className="inline-block text-xs font-medium bg-dark-blue/10 text-dark-blue px-2 py-0.5 rounded mb-4">
        {item.category}
      </span>

      {/* Equipment Image */}
      {(item.image || item.beforeImage) && (
        <div className="mb-5">
          <div className="aspect-[16/9] bg-gray-100 rounded-md flex items-center justify-center overflow-hidden border border-gray-200">
            <img
              src={item.image || item.beforeImage}
              alt={`${item.equipmentName} - laboratory equipment`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Problem Identified */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-grey uppercase tracking-wide mb-1">Problem Identified</h3>
        <p className="text-sm text-gray-700">{item.problemIdentified}</p>
      </div>

      {/* Repair Work Done */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-grey uppercase tracking-wide mb-1">Repair Work Done</h3>
        <p className="text-sm text-gray-700">{item.repairWorkDone}</p>
      </div>

      {/* Parts Addressed */}
      {item.partsAddressed && item.partsAddressed.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-grey uppercase tracking-wide mb-1">Parts Addressed</h3>
          <ul className="list-disc list-inside text-sm text-gray-700 space-y-0.5">
            {item.partsAddressed.map((part, index) => (
              <li key={index}>{part}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Final Status */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0" aria-hidden="true"></span>
        <p className="text-sm font-medium text-green-700">{item.finalStatus}</p>
      </div>
    </div>
  );
}

function ImagePlaceholder() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-8 h-8 text-gray-300"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default GallerySection;
