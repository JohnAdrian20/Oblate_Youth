import React, { useState } from 'react';
import { Sparkles, MapPin, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { ActivityCategory, Language, Activity } from '../types';
import { activitiesData } from '../data/activities';
import { translations } from '../data/translations';
import { Modal } from './Modal';

interface ActivitiesProps {
  currentLang: Language;
}

export const Activities: React.FC<ActivitiesProps> = ({ currentLang }) => {
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>('all');
  const [activeModalActivity, setActiveModalActivity] = useState<Activity | null>(null);

  const t = translations[currentLang];

  const filterTabs: { id: ActivityCategory; label: string }[] = [
    { id: 'all', label: t.activities.filterAll },
    { id: 'formation', label: t.activities.filterFormation },
    { id: 'leadership', label: t.activities.filterLeadership },
    { id: 'outreach', label: t.activities.filterOutreach },
    { id: 'counseling', label: t.activities.filterCounseling },
  ];

  const filteredActivities = activitiesData.filter((act) => {
    if (selectedCategory === 'all') return true;
    return act.category === selectedCategory;
  });

  return (
    <section id="activities" aria-labelledby="activities-heading" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omiteal-50 border border-omiteal-200 text-omiteal-700 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-omiteal-600" aria-hidden="true" />
            <span>{t.activities.tag}</span>
          </div>
          <h2 id="activities-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.activities.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ominavy-600 leading-relaxed">
            {t.activities.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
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
                    : 'bg-ominavy-50 text-ominavy-700 hover:bg-omiteal-50 hover:text-omiteal-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredActivities.map((act) => {
            const title = currentLang === 'en' ? act.titleEn : act.titleTa;
            const summary = currentLang === 'en' ? act.summaryEn : act.summaryTa;
            const location = currentLang === 'en' ? act.locationEn : act.locationTa;
            const schedule = currentLang === 'en' ? act.scheduleEn : act.scheduleTa;
            const impact = currentLang === 'en' ? act.impactEn : act.impactTa;
            const categoryBadge = currentLang === 'en' ? act.categoryLabelEn : act.categoryLabelTa;
            const statusBadgeText = currentLang === 'en' ? act.statusBadgeTextEn : act.statusBadgeTextTa;

            return (
              <article
                key={act.id}
                className="bg-white rounded-3xl border border-ominavy-100 shadow-omi-card hover:shadow-omi-hover hover:border-omiteal-200 transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Image & Badges */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-ominavy-100">
                  <img
                    src={act.image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    width="400"
                    height="208"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-ominavy-900/80 backdrop-blur-sm text-white text-[11px] font-semibold">
                      {categoryBadge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-omiteal-500 text-white text-[11px] font-bold shadow-sm">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      {statusBadgeText}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-ominavy-900 group-hover:text-omiteal-600 transition-colors mb-2.5 leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ominavy-600 leading-relaxed mb-4">
                      {summary}
                    </p>

                    <div className="space-y-2 border-t border-ominavy-50 pt-3 text-xs text-ominavy-700">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-omiteal-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <strong className="text-ominavy-900">{t.activities.locationLabel} </strong>
                          {location}
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Calendar className="w-3.5 h-3.5 text-omigold-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <strong className="text-ominavy-900">{t.activities.scheduleLabel} </strong>
                          {schedule}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-ominavy-100 flex items-center justify-between">
                    <span className="text-[11px] text-ominavy-500 font-medium line-clamp-1 max-w-[60%]">
                      {impact}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveModalActivity(act)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-omiteal-600 hover:text-omiteal-700 focus:outline-none focus:ring-2 focus:ring-omiteal-500 rounded p-1"
                    >
                      <span>{t.activities.viewDetails}</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Detail Modal */}
      {activeModalActivity && (
        <Modal
          isOpen={!!activeModalActivity}
          onClose={() => setActiveModalActivity(null)}
          title={currentLang === 'en' ? activeModalActivity.titleEn : activeModalActivity.titleTa}
        >
          <div className="space-y-4">
            <img
              src={activeModalActivity.image}
              alt=""
              className="w-full h-56 object-cover rounded-2xl border border-ominavy-100"
            />
            
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-omiteal-50 text-omiteal-700 text-xs font-semibold">
                {currentLang === 'en' ? activeModalActivity.categoryLabelEn : activeModalActivity.categoryLabelTa}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {currentLang === 'en' ? activeModalActivity.statusBadgeTextEn : activeModalActivity.statusBadgeTextTa}
              </span>
            </div>

            <p className="text-sm sm:text-base text-ominavy-800 leading-relaxed">
              {currentLang === 'en' ? activeModalActivity.descriptionEn : activeModalActivity.descriptionTa}
            </p>

            <div className="bg-ominavy-50/70 p-4 rounded-xl space-y-2 text-xs sm:text-sm">
              <p>
                <strong className="text-ominavy-900">{t.activities.locationLabel} </strong>
                {currentLang === 'en' ? activeModalActivity.locationEn : activeModalActivity.locationTa}
              </p>
              <p>
                <strong className="text-ominavy-900">{t.activities.scheduleLabel} </strong>
                {currentLang === 'en' ? activeModalActivity.scheduleEn : activeModalActivity.scheduleTa}
              </p>
              <p>
                <strong className="text-ominavy-900">{t.activities.impactLabel} </strong>
                {currentLang === 'en' ? activeModalActivity.impactEn : activeModalActivity.impactTa}
              </p>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
