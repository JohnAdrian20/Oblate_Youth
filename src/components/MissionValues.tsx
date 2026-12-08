import React from 'react';
import { Cross, Heart, Users2, Flame, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface MissionValuesProps {
  currentLang: Language;
}

export const MissionValues: React.FC<MissionValuesProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const values = [
    {
      icon: Cross,
      title: t.charism.val1Title,
      desc: t.charism.val1Desc,
      color: 'text-omiteal-600',
      bg: 'bg-omiteal-100/60',
      border: 'hover:border-omiteal-400',
    },
    {
      icon: Heart,
      title: t.charism.val2Title,
      desc: t.charism.val2Desc,
      color: 'text-rose-600',
      bg: 'bg-rose-100/60',
      border: 'hover:border-rose-300',
    },
    {
      icon: Users2,
      title: t.charism.val3Title,
      desc: t.charism.val3Desc,
      color: 'text-omigold-700',
      bg: 'bg-omigold-100/60',
      border: 'hover:border-omigold-400',
    },
    {
      icon: Flame,
      title: t.charism.val4Title,
      desc: t.charism.val4Desc,
      color: 'text-amber-600',
      bg: 'bg-amber-100/60',
      border: 'hover:border-amber-400',
    },
  ];

  return (
    <section id="charism" aria-labelledby="charism-heading" className="py-16 lg:py-24 bg-[#f8fdfe] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omiteal-50 border border-omiteal-200 text-omiteal-700 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-omiteal-600" aria-hidden="true" />
            <span>{t.charism.tag}</span>
          </div>
          <h2 id="charism-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.charism.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ominavy-700 leading-relaxed">
            {t.charism.lead}
          </p>
        </div>

        {/* Founder Quotation Card */}
        <div className="max-w-4xl mx-auto mb-12 p-6 sm:p-8 rounded-3xl bg-white border border-ominavy-100 shadow-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-omigold-500" />
          <blockquote className="pl-4 sm:pl-6">
            <p className="text-base sm:text-lg lg:text-xl font-medium text-ominavy-800 italic leading-relaxed">
              {t.charism.founderQuote}
            </p>
            <footer className="mt-3 text-xs sm:text-sm font-semibold text-omiteal-700">
              {t.charism.quoteSource}
            </footer>
          </blockquote>
        </div>

        {/* 4 Charism Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div
                key={idx}
                className={`bg-white p-6 sm:p-7 rounded-3xl border border-ominavy-100 shadow-omi-card hover:shadow-omi transition-all duration-300 flex flex-col items-start ${v.border}`}
              >
                <div className={`p-3 rounded-2xl ${v.bg} ${v.color} mb-5`}>
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-ominavy-900 mb-2">
                  {v.title}
                </h3>
                <p className="text-xs sm:text-sm text-ominavy-600 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
