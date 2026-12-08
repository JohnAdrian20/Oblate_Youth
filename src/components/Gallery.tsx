import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { GalleryCategory, Language } from '../types';
import { galleryData } from '../data/gallery';
import { translations } from '../data/translations';

interface GalleryProps {
  currentLang: Language;
}

export const Gallery: React.FC<GalleryProps> = ({ currentLang }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const t = translations[currentLang];

  const filterTabs: { id: GalleryCategory; label: string }[] = [
    { id: 'all', label: t.gallery.filterAll },
    { id: 'field', label: t.gallery.filterField },
    { id: 'retreats', label: t.gallery.filterRetreats },
    { id: 'empowerment', label: t.gallery.filterEmpowerment },
    { id: 'culture', label: t.gallery.filterCulture },
  ];

  const filteredItems = galleryData.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const handleNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  // Keyboard accessibility listeners for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    if (lightboxIndex !== null) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [lightboxIndex, handleNext, handlePrev, handleClose]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="py-16 lg:py-24 bg-[#f8fdfe] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omiteal-50 border border-omiteal-200 text-omiteal-700 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-omiteal-600" aria-hidden="true" />
            <span>{t.gallery.tag}</span>
          </div>
          <h2 id="gallery-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ominavy-600 leading-relaxed">
            {t.gallery.subtitle}
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{t.gallery.approvedNotice}</span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => {
            const isSelected = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-omiteal-500 ${
                  isSelected
                    ? 'bg-omiteal-500 text-white shadow-md'
                    : 'bg-white text-ominavy-700 border border-ominavy-200 hover:bg-omiteal-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => {
            const title = currentLang === 'en' ? item.titleEn : item.titleTa;
            const caption = currentLang === 'en' ? item.captionEn : item.captionTa;
            const location = currentLang === 'en' ? item.locationEn : item.locationTa;
            const categoryBadge = currentLang === 'en' ? item.categoryLabelEn : item.categoryLabelTa;

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-omi-card hover:shadow-omi-hover border border-ominavy-100 transition-all duration-300 cursor-pointer flex flex-col focus:outline-none focus:ring-2 focus:ring-omiteal-500"
                aria-label={`View photo: ${title}`}
              >
                {/* Image */}
                <div className="relative h-56 sm:h-48 w-full overflow-hidden bg-ominavy-100">
                  <img
                    src={item.src}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    width="320"
                    height="192"
                  />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 rounded-full bg-ominavy-950/75 backdrop-blur-sm text-white text-[10px] font-semibold">
                      {categoryBadge}
                    </span>
                  </div>

                  {/* Expand Icon Overlay */}
                  <div className="absolute inset-0 bg-ominavy-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <div className="p-2.5 rounded-full bg-white/90 text-ominavy-900 shadow-md">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-ominavy-900 group-hover:text-omiteal-600 transition-colors line-clamp-1 mb-1">
                      {title}
                    </h3>
                    <p className="text-xs text-ominavy-600 line-clamp-2 leading-relaxed">
                      {caption}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-ominavy-50 flex items-center justify-between text-[11px] text-ominavy-500">
                    <span className="truncate max-w-[140px]">{location}</span>
                    <span>{item.dateEn}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Accessible Fullscreen Lightbox Modal */}
      {currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox Viewer"
          onClick={handleClose}
          style={{ backgroundColor: 'rgba(2, 16, 28, 0.84)' }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.gallery.closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label={t.gallery.prevImage}
            className="absolute left-3 sm:left-6 z-20 p-2.5 sm:p-3.5 rounded-full bg-white/15 hover:bg-omiteal-500 border border-white/30 text-white shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label={t.gallery.nextImage}
            className="absolute right-3 sm:right-6 z-20 p-2.5 sm:p-3.5 rounded-full bg-white/15 hover:bg-omiteal-500 border border-white/30 text-white shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Lightbox Center Content */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center z-10 p-2"
          >
            <div className="relative max-h-[68vh] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/20 bg-black">
              <img
                src={currentItem.src}
                alt={currentLang === 'en' ? currentItem.titleEn : currentItem.titleTa}
                className="max-h-[68vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>

            {/* Caption & Meta */}
            <div className="mt-5 w-full text-center text-white max-w-2xl px-4">
              <h3 className="text-base sm:text-xl font-bold text-white drop-shadow">
                {currentLang === 'en' ? currentItem.titleEn : currentItem.titleTa}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 mt-1.5 leading-relaxed">
                {currentLang === 'en' ? currentItem.captionEn : currentItem.captionTa}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-omiteal-300">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-omigold-300" />
                  {currentLang === 'en' ? currentItem.locationEn : currentItem.locationTa}
                </span>
                <span className="text-white/40">•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-omigold-300" />
                  {currentLang === 'en' ? currentItem.dateEn : currentItem.dateTa}
                </span>
                <span className="text-white/40">•</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white">
                  {lightboxIndex! + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
