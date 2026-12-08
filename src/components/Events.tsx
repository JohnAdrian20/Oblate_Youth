import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, User, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { Language, EventItem } from '../types';
import { eventsData } from '../data/events';
import { translations } from '../data/translations';
import { Modal } from './Modal';

interface EventsProps {
  currentLang: Language;
}

export const Events: React.FC<EventsProps> = ({ currentLang }) => {
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const t = translations[currentLang];

  const monthTabs = [
    { id: 'all', label: t.events.filterAll },
    { id: 'Nov', label: t.events.filterNov },
    { id: 'Dec', label: t.events.filterDec },
    { id: 'Jan', label: t.events.filterJan },
    { id: 'Feb', label: t.events.filterFeb },
  ];

  const filteredEvents = eventsData.filter((evt) => {
    if (selectedMonth === 'all') return true;
    return evt.month === selectedMonth;
  });

  return (
    <section id="events" aria-labelledby="events-heading" className="py-16 lg:py-24 bg-[#f8fdfe] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omigold-100 border border-omigold-300 text-omigold-800 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-omigold-600" aria-hidden="true" />
            <span>{t.events.tag}</span>
          </div>
          <h2 id="events-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.events.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ominavy-600 leading-relaxed">
            {t.events.subtitle}
          </p>
        </div>

        {/* Month Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {monthTabs.map((tab) => {
            const isSelected = selectedMonth === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedMonth(tab.id)}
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

        {/* Events List / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredEvents.map((evt) => {
            const title = currentLang === 'en' ? evt.titleEn : evt.titleTa;
            const summary = currentLang === 'en' ? evt.summaryEn : evt.summaryTa;
            const time = currentLang === 'en' ? evt.timeEn : evt.timeTa;
            const location = currentLang === 'en' ? evt.locationEn : evt.locationTa;
            const category = currentLang === 'en' ? evt.categoryEn : evt.categoryTa;
            const coordinator = currentLang === 'en' ? evt.coordinatorEn : evt.coordinatorTa;
            const statusText = currentLang === 'en' ? evt.statusTextEn : evt.statusTextTa;
            const isProvisional = evt.statusBadge === 'provisional';

            return (
              <div
                key={evt.id}
                className="bg-white rounded-3xl border border-ominavy-100 shadow-omi-card hover:shadow-omi hover:border-omiteal-200 p-6 flex flex-col justify-between transition-all duration-300 group"
              >
                <div>
                  
                  {/* Top Bar: Date Badge & Category Tag */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-omiteal-500 to-omiteal-600 text-white font-bold shadow-sm shrink-0">
                        <span className="text-[10px] uppercase tracking-wider">{evt.month}</span>
                        <span className="text-xl leading-none">{evt.day}</span>
                      </div>
                      <div>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ominavy-100 text-ominavy-800">
                          {category}
                        </span>
                        <div className="text-[11px] text-ominavy-500 mt-1">Year {evt.year}</div>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        isProvisional
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {isProvisional ? (
                        <AlertCircle className="w-3 h-3 text-amber-600" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      )}
                      <span>{statusText}</span>
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="text-lg font-bold text-ominavy-900 group-hover:text-omiteal-600 transition-colors mb-2 leading-snug">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ominavy-600 leading-relaxed mb-4">
                    {summary}
                  </p>

                  {/* Meta Details */}
                  <div className="space-y-1.5 text-xs text-ominavy-700 bg-ominavy-50/60 p-3 rounded-2xl">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-omiteal-600 shrink-0" aria-hidden="true" />
                      <span>{time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-omigold-600 shrink-0" aria-hidden="true" />
                      <span className="truncate">{location}</span>
                    </div>
                  </div>

                </div>

                {/* Footer Action */}
                <div className="mt-5 pt-4 border-t border-ominavy-100 flex items-center justify-between">
                  <div className="text-[11px] text-ominavy-500 flex items-center gap-1">
                    <User className="w-3 h-3 text-ominavy-400" />
                    <span className="truncate max-w-[150px]">{coordinator}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(evt)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-omiteal-50 text-omiteal-700 hover:bg-omiteal-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>{t.events.detailsBtn}</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Accessible Event Details Modal */}
      {selectedEvent && (
        <Modal
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
          title={currentLang === 'en' ? selectedEvent.titleEn : selectedEvent.titleTa}
        >
          <div className="space-y-4">
            
            {/* Modal Subheader */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-omiteal-50 text-omiteal-700 text-xs font-semibold">
                {currentLang === 'en' ? selectedEvent.categoryEn : selectedEvent.categoryTa}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${
                  selectedEvent.statusBadge === 'provisional'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {selectedEvent.statusBadge === 'provisional' ? <AlertCircle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                {currentLang === 'en' ? selectedEvent.statusTextEn : selectedEvent.statusTextTa}
              </span>
            </div>

            {/* Time & Venue Info Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-ominavy-50 p-4 rounded-2xl text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-omiteal-600" />
                <span>
                  <strong>Date: </strong>
                  {selectedEvent.day} {selectedEvent.month} {selectedEvent.year}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-omiteal-600" />
                <span>
                  <strong>Time: </strong>
                  {currentLang === 'en' ? selectedEvent.timeEn : selectedEvent.timeTa}
                </span>
              </div>
              <div className="sm:col-span-2 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-omigold-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Location: </strong>
                  {currentLang === 'en' ? selectedEvent.locationEn : selectedEvent.locationTa}
                </span>
              </div>
            </div>

            {/* Full Itinerary / Details List */}
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-ominavy-900">Itinerary & Information:</h4>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-ominavy-700 leading-relaxed">
                {(currentLang === 'en' ? selectedEvent.fullDetailsEn : selectedEvent.fullDetailsTa).map(
                  (detail, i) => (
                    <li key={i}>{detail}</li>
                  )
                )}
              </ul>
            </div>

            {/* Coordinator & Registration Box */}
            <div className="mt-4 pt-4 border-t border-ominavy-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-ominavy-500 font-medium">{t.events.coordinatorLabel} </span>
                <span className="font-semibold text-ominavy-900">
                  {currentLang === 'en' ? selectedEvent.coordinatorEn : selectedEvent.coordinatorTa}
                </span>
              </div>
              <a
                href="#contact"
                onClick={() => setSelectedEvent(null)}
                className="px-4 py-2 rounded-full bg-omiteal-500 hover:bg-omiteal-600 text-white font-semibold shadow-sm transition-colors text-center w-full sm:w-auto"
              >
                {t.events.rsvpBadge}
              </a>
            </div>

          </div>
        </Modal>
      )}
    </section>
  );
};
