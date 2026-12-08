import React, { useState } from 'react';
import { User, Calendar, Quote, ChevronRight, Sparkles } from 'lucide-react';
import { Language, YouthStory } from '../types';
import { storiesData } from '../data/stories';
import { translations } from '../data/translations';
import { Modal } from './Modal';

interface StoriesProps {
  currentLang: Language;
}

export const Stories: React.FC<StoriesProps> = ({ currentLang }) => {
  const [activeStory, setActiveStory] = useState<YouthStory | null>(null);

  const t = translations[currentLang];

  return (
    <section id="stories" aria-labelledby="stories-heading" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omiteal-50 border border-omiteal-200 text-omiteal-700 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-omiteal-600" aria-hidden="true" />
            <span>{t.stories.tag}</span>
          </div>
          <h2 id="stories-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.stories.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ominavy-600 leading-relaxed">
            {t.stories.subtitle}
          </p>
        </div>

        {/* Stories Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {storiesData.map((st) => {
            const title = currentLang === 'en' ? st.titleEn : st.titleTa;
            const author = currentLang === 'en' ? st.authorEn : st.authorTa;
            const role = currentLang === 'en' ? st.roleEn : st.roleTa;
            const date = currentLang === 'en' ? st.dateEn : st.dateTa;
            const summary = currentLang === 'en' ? st.summaryEn : st.summaryTa;
            const leadQuote = currentLang === 'en' ? st.leadQuoteEn : st.leadQuoteTa;
            const themeTag = currentLang === 'en' ? st.themeTagEn : st.themeTagTa;

            return (
              <article
                key={st.id}
                className="bg-white rounded-3xl border border-ominavy-100 shadow-omi-card hover:shadow-omi-hover hover:border-omiteal-200 transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-48 w-full overflow-hidden bg-ominavy-100">
                  <img
                    src={st.image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    width="400"
                    height="192"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-ominavy-900/80 backdrop-blur-sm text-white text-[11px] font-semibold">
                      {themeTag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Date & Author */}
                    <div className="flex items-center gap-3 text-xs text-ominavy-500 mb-2.5">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-omiteal-600" />
                        {date}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-ominavy-900 group-hover:text-omiteal-600 transition-colors mb-2.5 leading-snug">
                      {title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ominavy-600 leading-relaxed mb-4 line-clamp-3">
                      {summary}
                    </p>

                    {/* Pull Quote Preview */}
                    <div className="p-3 rounded-xl bg-omiteal-50/70 border-l-2 border-omiteal-500 text-xs italic text-ominavy-800 line-clamp-2">
                      {leadQuote}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-4 border-t border-ominavy-100 flex items-center justify-between">
                    <div className="text-xs">
                      <div className="font-bold text-ominavy-900 flex items-center gap-1">
                        <User className="w-3 h-3 text-omiteal-600" />
                        <span className="truncate max-w-[130px]">{author}</span>
                      </div>
                      <div className="text-[10px] text-ominavy-500 truncate max-w-[130px]">{role}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveStory(st)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-omiteal-600 hover:text-omiteal-700 focus:outline-none focus:ring-2 focus:ring-omiteal-500 rounded p-1"
                    >
                      <span>{t.stories.readMore}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Accessible Story Read-More Modal */}
      {activeStory && (
        <Modal
          isOpen={!!activeStory}
          onClose={() => setActiveStory(null)}
          title={currentLang === 'en' ? activeStory.titleEn : activeStory.titleTa}
          maxWidth="max-w-3xl"
        >
          <div className="space-y-5">
            {/* Author Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ominavy-100 text-xs text-ominavy-600">
              <div className="flex items-center gap-2">
                <span className="font-bold text-ominavy-900 text-sm">
                  {currentLang === 'en' ? activeStory.authorEn : activeStory.authorTa}
                </span>
                <span>•</span>
                <span>{currentLang === 'en' ? activeStory.roleEn : activeStory.roleTa}</span>
              </div>
              <div className="flex items-center gap-1 text-omiteal-700">
                <Calendar className="w-3.5 h-3.5" />
                <span>{currentLang === 'en' ? activeStory.dateEn : activeStory.dateTa}</span>
              </div>
            </div>

            {/* Feature Image */}
            <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-sm">
              <img
                src={activeStory.image}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* Pull Quote */}
            <div className="p-4 rounded-2xl bg-omigold-50 border-l-4 border-omigold-500 text-ominavy-900 italic font-medium text-sm sm:text-base leading-relaxed">
              <Quote className="w-6 h-6 text-omigold-400 mb-1" />
              {currentLang === 'en' ? activeStory.leadQuoteEn : activeStory.leadQuoteTa}
            </div>

            {/* Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-ominavy-800 leading-relaxed">
              {(currentLang === 'en' ? activeStory.paragraphsEn : activeStory.paragraphsTa).map(
                (p, idx) => (
                  <p key={idx}>{p}</p>
                )
              )}
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-ominavy-100 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                className="px-5 py-2 rounded-full bg-ominavy-100 hover:bg-ominavy-200 text-ominavy-800 text-xs font-semibold transition-colors"
              >
                {t.stories.closeModal}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
