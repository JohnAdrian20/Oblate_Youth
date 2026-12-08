import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { FatherMessage } from './components/FatherMessage';
import { JoyfulGivers } from './components/JoyfulGivers';
import { Activities } from './components/Activities';
import { Events } from './components/Events';
import { Stories } from './components/Stories';
import { Gallery } from './components/Gallery';
import { Resources } from './components/Resources';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { SHOW_FATHER_MESSAGE, SHOW_LEGACY_ABOUT, SHOW_RESOURCES } from './config/sections';

export const App: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>('hero');

  // ScrollSpy to track active visible section for anchor navigation
  useEffect(() => {
    const sectionIds = [
      'hero',
      'about',
      'activities',
      'events',
      'stories',
      'gallery',
      ...(SHOW_RESOURCES ? ['resources'] : []),
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fdfe] text-[#092f3d] selection:bg-omiteal-500 selection:text-white">
      {/* Top Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-omiteal-500 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
      >
        Skip to main content
      </a>

      {/* Header with Emblem, Navigation, Language Selector & Mobile Drawer */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        activeSection={activeSection}
      />

      {/* Main Public Content */}
      <main id="main-content" className="flex-1 overflow-x-clip focus:outline-none">
        {/* 1. Welcome Hero */}
        <Hero currentLang={currentLang} />

        {/* 2. About Oblate Youth (temporarily hidden) */}
        {SHOW_LEGACY_ABOUT && <About currentLang={currentLang} />}

        {/* 3. Message from the Youth Ministry Director (temporarily hidden) */}
        {SHOW_FATHER_MESSAGE && <FatherMessage currentLang={currentLang} />}

        {/* 4. Joyful Givers Identity, Vision, Mission, 7 Core Values, Objectives & Oblate Charism */}
        <JoyfulGivers currentLang={currentLang} />

        {/* 5. Activities & Confirmed Programmes */}
        <Activities currentLang={currentLang} />

        {/* 6. Upcoming Events Calendar & List */}
        <Events currentLang={currentLang} />

        {/* 7. Youth Stories & News */}
        <Stories currentLang={currentLang} />

        {/* 8. Photo & Video Gallery */}
        <Gallery currentLang={currentLang} />

        {/* 9. Approved Resources & Downloads (temporarily hidden) */}
        {SHOW_RESOURCES && <Resources currentLang={currentLang} />}

        {/* 10. Join / Contact Form */}
        <ContactForm currentLang={currentLang} />
      </main>

      {/* 11. Footer with OMI Jaffna Links */}
      <Footer currentLang={currentLang} />
    </div>
  );
};

export default App;
