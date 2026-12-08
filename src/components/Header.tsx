import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { Language, NavItem } from '../types';
import { translations } from '../data/translations';
import { SHOW_RESOURCES } from '../config/sections';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  activeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[currentLang];

  const navItems: NavItem[] = [
    { id: 'about', labelEn: t.nav.about, labelTa: t.nav.about, href: '#about' },
    { id: 'activities', labelEn: t.nav.activities, labelTa: t.nav.activities, href: '#activities' },
    { id: 'events', labelEn: t.nav.events, labelTa: t.nav.events, href: '#events' },
    { id: 'stories', labelEn: t.nav.stories, labelTa: t.nav.stories, href: '#stories' },
    { id: 'gallery', labelEn: t.nav.gallery, labelTa: t.nav.gallery, href: '#gallery' },
    ...(SHOW_RESOURCES
      ? [{ id: 'resources', labelEn: t.nav.resources, labelTa: t.nav.resources, href: '#resources' }]
      : []),
  ];

  // Track scroll position for subtle elevation change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setLangDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-omiteal-500/15 py-2.5'
            : 'bg-white/95 backdrop-blur-sm border-b border-ominavy-100 py-3.5'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Emblem Branding */}
          <a
            href="#hero"
            aria-label="Oblate Youth Home"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-omiteal-500 rounded-lg p-1"
          >
            <img
              src="/assets/oblate_youth_logo.jpg"
              alt="Oblate Youth of Jaffna Province – Joyful Givers emblem"
              className="h-11 sm:h-12 w-11 sm:w-12 rounded-xl object-contain bg-white p-0.5 shadow-sm border border-ominavy-100 transition-transform group-hover:scale-105 duration-200"
              width="48"
              height="48"
            />
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold text-ominavy-800 leading-tight tracking-tight group-hover:text-omiteal-600 transition-colors">
                {t.siteTitle}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-ominavy-400 hidden xs:inline-block">
                OMI Jaffna Province
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`px-2.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-omiteal-500 text-white shadow-sm'
                      : 'text-ominavy-700 hover:text-omiteal-600 hover:bg-omiteal-50'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.labelEn}
                </a>
              );
            })}
          </nav>

          {/* Right Header Actions: Language Switcher & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-ominavy-200 text-xs sm:text-sm font-medium text-ominavy-800 hover:border-omiteal-400 hover:bg-omiteal-50 transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500"
                aria-haspopup="true"
                aria-expanded={langDropdownOpen}
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-omiteal-600" aria-hidden="true" />
                <span className="font-semibold">{currentLang === 'en' ? 'English' : 'தமிழ்'}</span>
                <ChevronDown className="w-3 h-3 text-ominavy-400" aria-hidden="true" />
              </button>

              {langDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setLangDropdownOpen(false)}
                    aria-hidden="true"
                  />
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-32 rounded-xl bg-white shadow-lg border border-omiteal-100 py-1.5 z-20 animate-in fade-in zoom-in-95 duration-150"
                  >
                    <button
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        onLanguageChange('en');
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm flex items-center justify-between ${
                        currentLang === 'en'
                          ? 'bg-omiteal-50 text-omiteal-700 font-semibold'
                          : 'text-ominavy-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>English</span>
                      {currentLang === 'en' && <span className="w-1.5 h-1.5 rounded-full bg-omiteal-500" />}
                    </button>
                    <button
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        onLanguageChange('ta');
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm flex items-center justify-between ${
                        currentLang === 'ta'
                          ? 'bg-omiteal-50 text-omiteal-700 font-semibold'
                          : 'text-ominavy-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="font-tamil">தமிழ்</span>
                      {currentLang === 'ta' && <span className="w-1.5 h-1.5 rounded-full bg-omiteal-500" />}
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Quick Contact CTA for Desktop */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="hidden md:inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-omiteal-500 hover:bg-omiteal-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow-omi"
            >
              {t.nav.contact}
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-ominavy-700 hover:text-omiteal-600 hover:bg-omiteal-50 transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>

          </div>
        </div>
      </header>

      {/* Spacer matching fixed header height so top content is never covered */}
      <div className="h-[68px] sm:h-[76px] shrink-0" aria-hidden="true" />

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-[64px] sm:top-[72px] z-50 lg:hidden bg-ominavy-900/60 backdrop-blur-sm transition-opacity"
        >
          <div className="bg-white border-b border-omiteal-100 shadow-xl max-h-[85vh] overflow-y-auto px-6 py-6 animate-in slide-in-from-top-4 duration-200">
            <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation Links">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? 'bg-omiteal-500 text-white font-semibold shadow-sm'
                        : 'text-ominavy-800 hover:bg-omiteal-50 hover:text-omiteal-600'
                    }`}
                  >
                    {item.labelEn}
                  </a>
                );
              })}
            </nav>

            {/* Mobile Join Us CTA Button */}
            <div className="mt-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contact');
                }}
                className="w-full flex items-center justify-center px-4 py-3 rounded-xl bg-omiteal-500 hover:bg-omiteal-600 text-white font-semibold text-sm shadow-md transition-all text-center"
              >
                {t.nav.contact}
              </a>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-ominavy-400">
                <span>Select Language</span>
                <span className="font-semibold text-omiteal-600">
                  {currentLang === 'en' ? 'English (Current)' : 'தமிழ் (தற்போது)'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border text-center transition-colors ${
                    currentLang === 'en'
                      ? 'bg-omiteal-500 text-white border-omiteal-500 font-semibold'
                      : 'border-ominavy-200 text-ominavy-700 hover:bg-gray-50'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('ta')}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border text-center transition-colors font-tamil ${
                    currentLang === 'ta'
                      ? 'bg-omiteal-500 text-white border-omiteal-500 font-semibold'
                      : 'border-ominavy-200 text-ominavy-700 hover:bg-gray-50'
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
