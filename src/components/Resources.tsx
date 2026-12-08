import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Language, ResourceItem } from '../types';
import { resourcesData } from '../data/resources';
import { translations } from '../data/translations';

interface ResourcesProps {
  currentLang: Language;
}

export const Resources: React.FC<ResourcesProps> = ({ currentLang }) => {
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const t = translations[currentLang];

  const handleDownload = (res: ResourceItem) => {
    const title = currentLang === 'en' ? res.titleEn : res.titleTa;
    setDownloadToast(`Preparing download: "${title}" (${res.format}, ${res.size})`);
    setTimeout(() => {
      setDownloadToast(null);
    }, 4500);
  };

  return (
    <section id="resources" aria-labelledby="resources-heading" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omiteal-50 border border-omiteal-200 text-omiteal-700 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-omiteal-600" aria-hidden="true" />
            <span>{t.resources.tag}</span>
          </div>
          <h2 id="resources-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.resources.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ominavy-600 leading-relaxed">
            {t.resources.subtitle}
          </p>
        </div>

        {/* Resources Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {resourcesData.map((res) => {
            const title = currentLang === 'en' ? res.titleEn : res.titleTa;
            const category = currentLang === 'en' ? res.categoryEn : res.categoryTa;
            const desc = currentLang === 'en' ? res.descriptionEn : res.descriptionTa;
            const status = currentLang === 'en' ? res.status : res.statusTa;
            const isApproved = res.status === 'Approved';

            return (
              <div
                key={res.id}
                className="bg-white rounded-3xl border border-ominavy-100 shadow-omi-card hover:shadow-omi p-6 flex flex-col justify-between transition-all duration-300 group"
              >
                <div>
                  
                  {/* Card Header: Icon & Badges */}
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="p-3 rounded-2xl bg-omiteal-50 text-omiteal-600 group-hover:bg-omiteal-500 group-hover:text-white transition-colors duration-200">
                      <FileText className="w-6 h-6" />
                    </div>
                    
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        isApproved
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {isApproved ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <Clock className="w-3 h-3 text-amber-600" />}
                      <span>{status}</span>
                    </span>
                  </div>

                  {/* Title & Category */}
                  <span className="text-[11px] font-bold text-omiteal-600 uppercase tracking-wider block mb-1">
                    {category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-ominavy-900 group-hover:text-omiteal-600 transition-colors mb-2.5 leading-snug">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ominavy-600 leading-relaxed mb-4">
                    {desc}
                  </p>
                </div>

                {/* Card Footer: File Info & Download Button */}
                <div className="pt-4 border-t border-ominavy-100 flex items-center justify-between">
                  <div className="text-xs text-ominavy-500">
                    <span className="font-semibold text-ominavy-700">{res.format}</span>
                    <span className="mx-1">•</span>
                    <span>{res.size}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownload(res)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-omiteal-500 hover:bg-omiteal-600 text-white text-xs font-semibold shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-omiteal-500"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.resources.downloadBtn}</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Download Feedback Notification Toast */}
        {downloadToast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 max-w-md bg-ominavy-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-omiteal-400 flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-200"
          >
            <Download className="w-5 h-5 text-omiteal-400 shrink-0 animate-bounce" />
            <div className="text-xs sm:text-sm font-medium leading-tight">
              {downloadToast}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
