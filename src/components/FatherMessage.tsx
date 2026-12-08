import React from 'react';
import { Quote, Award, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FatherMessageProps {
  currentLang: Language;
}

export const FatherMessage: React.FC<FatherMessageProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section
      id="father-message"
      aria-labelledby="father-message-heading"
      className="py-16 lg:py-24 bg-gradient-to-b from-white via-omiteal-50/20 to-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omigold-100 border border-omigold-300 text-omigold-800 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-omigold-600" aria-hidden="true" />
            <span>{t.fatherMessage.tag}</span>
          </div>
          <h2 id="father-message-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.fatherMessage.title}
          </h2>
        </div>

        {/* Message Card Container with Gold/Teal Accents */}
        <div className="relative max-w-5xl mx-auto bg-white rounded-3xl border border-ominavy-100 shadow-xl overflow-hidden p-6 sm:p-10 lg:p-12">
          
          {/* Subtle top decorative ribbon */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-omiteal-500 via-omigold-500 to-omiteal-500" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Father Portrait & Identification */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative group">
                <div
                  className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-omiteal-400 to-omigold-400 blur-sm opacity-70 group-hover:opacity-100 transition duration-300"
                  aria-hidden="true"
                />
                <img
                  src="/assets/father_provincial.jpg"
                  alt="Rev. Fr. S. R. Satheeskumar, OMI - Director, Gnanatheepam Youth Empowerment Centre"
                  className="relative rounded-2xl w-48 sm:w-56 h-60 sm:h-64 object-cover object-top shadow-md border-2 border-white"
                  width="224"
                  height="256"
                />
              </div>

              <h3 className="mt-4 text-lg font-bold text-ominavy-900 leading-snug">
                {t.fatherMessage.author}
              </h3>
              <p className="text-xs text-omiteal-700 font-medium mt-1 max-w-xs leading-relaxed">
                {t.fatherMessage.designation}
              </p>
              
              <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ominavy-50 border border-ominavy-200 text-ominavy-700 text-[11px] font-semibold">
                <Award className="w-3.5 h-3.5 text-omigold-600" aria-hidden="true" />
                <span>{t.fatherMessage.badgeText}</span>
              </div>
            </div>

            {/* Message Body & Direct Quotation */}
            <div className="md:col-span-8 flex flex-col">
              
              {/* Highlight Quote Box */}
              <div className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-omigold-50/70 via-omigold-50/30 to-omiteal-50/30 border-l-4 border-omigold-500 mb-6 shadow-sm">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-omigold-300 pointer-events-none" aria-hidden="true" />
                <p className="text-sm sm:text-base font-semibold italic text-ominavy-800 leading-relaxed">
                  {t.fatherMessage.quote}
                </p>
              </div>

              {/* Message Paragraphs */}
              <div className="space-y-4 text-sm sm:text-base text-ominavy-700 leading-relaxed">
                <p>{t.fatherMessage.p1}</p>
                <p>{t.fatherMessage.p2}</p>
                <p>{t.fatherMessage.p3}</p>
              </div>

              {/* Blessing */}
              <div className="mt-6 pt-5 border-t border-ominavy-100 flex items-center gap-2 text-xs sm:text-sm font-semibold text-omiteal-800">
                <Sparkles className="w-4 h-4 text-omigold-600 shrink-0" aria-hidden="true" />
                <span className="italic">{t.fatherMessage.blessing}</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
