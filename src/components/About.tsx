import React from 'react';
import { BookOpen, Users, Compass, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface AboutProps {
  currentLang: Language;
}

export const About: React.FC<AboutProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omiteal-50 border border-omiteal-200 text-omiteal-700 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            {t.about.tag}
          </div>
          <h2 id="about-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.about.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ominavy-700 leading-relaxed">
            {t.about.lead}
          </p>
        </div>

        {/* Content Grid: Text & 3 Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Narrative Info Box */}
          <div className="lg:col-span-5 bg-gradient-to-br from-ominavy-50/70 to-omiteal-50/40 p-6 sm:p-8 rounded-3xl border border-ominavy-100 shadow-sm flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-omiteal-500 text-white text-xs font-semibold mb-4">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.about.badgeApproved}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-ominavy-900 mb-4">
                Accompaniment Across Jaffna & Eastern Missions
              </h3>
              <p className="text-sm sm:text-base text-ominavy-700 leading-relaxed mb-4">
                {t.about.p1}
              </p>
              <p className="text-sm sm:text-base text-ominavy-700 leading-relaxed">
                {t.about.p2}
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-ominavy-200/60 flex items-center justify-between text-xs text-ominavy-600">
              <span className="font-semibold text-omiteal-700">Province Founded: 1847</span>
              <span>Headquarters: Thodarpaham, Jaffna</span>
            </div>
          </div>

          {/* 3 Interactive Pillar Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            
            {/* Pillar 1 */}
            <div className="bg-white p-6 rounded-2xl border border-ominavy-100 shadow-omi-card hover:shadow-omi hover:border-omiteal-300 transition-all duration-300 flex flex-col items-start group">
              <div className="p-3 rounded-xl bg-omiteal-100/60 text-omiteal-600 mb-4 group-hover:bg-omiteal-500 group-hover:text-white transition-colors duration-200">
                <BookOpen className="w-6 h-6" aria-hidden="true" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-ominavy-900 mb-2">
                {t.about.pillar1Title}
              </h4>
              <p className="text-xs sm:text-sm text-ominavy-600 leading-relaxed">
                {t.about.pillar1Desc}
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white p-6 rounded-2xl border border-ominavy-100 shadow-omi-card hover:shadow-omi hover:border-omiteal-300 transition-all duration-300 flex flex-col items-start group">
              <div className="p-3 rounded-xl bg-omigold-100/60 text-omigold-700 mb-4 group-hover:bg-omigold-500 group-hover:text-ominavy-900 transition-colors duration-200">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-ominavy-900 mb-2">
                {t.about.pillar2Title}
              </h4>
              <p className="text-xs sm:text-sm text-ominavy-600 leading-relaxed">
                {t.about.pillar2Desc}
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white p-6 rounded-2xl border border-ominavy-100 shadow-omi-card hover:shadow-omi hover:border-omiteal-300 transition-all duration-300 flex flex-col items-start group">
              <div className="p-3 rounded-xl bg-omiteal-100/60 text-omiteal-600 mb-4 group-hover:bg-omiteal-500 group-hover:text-white transition-colors duration-200">
                <Users className="w-6 h-6" aria-hidden="true" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-ominavy-900 mb-2">
                {t.about.pillar3Title}
              </h4>
              <p className="text-xs sm:text-sm text-ominavy-600 leading-relaxed">
                {t.about.pillar3Desc}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
