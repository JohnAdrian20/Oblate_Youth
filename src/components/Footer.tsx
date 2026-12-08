import React, { useRef } from 'react';
import { ArrowRight, ArrowUp, ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { footerContact, socialLinks, SocialPlatform } from '../data/footer';

interface FooterProps {
  currentLang: Language;
}

/* Brand icons as inline SVG (lucide no longer ships brand marks) */
const SocialIcon: React.FC<{ platform: SocialPlatform }> = ({ platform }) => {
  if (platform === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
      </svg>
    );
  }
  if (platform === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    );
  }
  return <Globe className="w-4 h-4" aria-hidden="true" />;
};

/* Seamless wave path: two identical periods of 1440 units so a -50% translate loops perfectly */
const WAVE_PATH =
  'M0,110 C240,190 480,190 720,110 C960,30 1200,30 1440,110 C1680,190 1920,190 2160,110 C2400,30 2640,30 2880,110 V0 H0 Z';

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const bandRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.activities, href: '#activities' },
    { label: t.nav.events, href: '#events' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.contact, href: '#contact' },
  ];

  // Update CSS variables directly (no React re-render on every mouse move)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = bandRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--px', `${(x / rect.width - 0.5).toFixed(3)}`);
    el.style.setProperty('--py', `${(y / rect.height - 0.5).toFixed(3)}`);
  };

  const handlePointerLeave = () => {
    const el = bandRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-[#f8fdfe]" aria-labelledby="footer-cta-heading">
      {/* ===== Gradient band with wavy top edge ===== */}
      <div
        ref={bandRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group/band relative overflow-hidden text-white"
        style={{
          background: 'linear-gradient(115deg, #0e9fb5 0%, #0c7f99 42%, #0a5e8f 72%, #0b3d91 100%)',
          ['--mx' as string]: '50%',
          ['--my' as string]: '50%',
          ['--px' as string]: '0',
          ['--py' as string]: '0',
        }}
      >
        {/* Wave layers (light fill cuts the wave into the gradient) */}
        <div className="absolute top-0 left-0 w-full h-24 sm:h-32 lg:h-40 overflow-hidden pointer-events-none" aria-hidden="true">
          <svg
            className="absolute top-0 left-0 h-full w-[200%] animate-wave-fast opacity-40"
            viewBox="0 0 2880 200"
            preserveAspectRatio="none"
          >
            <path d={WAVE_PATH} transform="translate(0,22)" fill="#bcebf3" />
          </svg>
          <svg
            className="absolute top-0 left-0 h-full w-[200%] animate-wave-slow"
            viewBox="0 0 2880 200"
            preserveAspectRatio="none"
          >
            <path d={WAVE_PATH} fill="#f8fdfe" />
          </svg>
        </div>

        {/* Cursor-following light */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/band:opacity-100 transition-opacity duration-500"
          style={{ background: 'radial-gradient(480px circle at var(--mx) var(--my), rgba(255,255,255,0.14), transparent 70%)' }}
          aria-hidden="true"
        />

        {/* Parallax arch shapes (echo of the reference's soft background forms) */}
        <div
          className="pointer-events-none absolute bottom-0 right-[8%] w-40 sm:w-56 h-64 sm:h-80 rounded-t-full bg-white/[0.06] transition-transform duration-500 ease-out"
          style={{ transform: 'translate(calc(var(--px) * -36px), calc(var(--py) * -20px))' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-[24%] w-28 sm:w-40 h-44 sm:h-60 rounded-t-full bg-white/[0.05] transition-transform duration-500 ease-out"
          style={{ transform: 'translate(calc(var(--px) * 24px), calc(var(--py) * 14px))' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-[18%] w-48 sm:w-72 h-40 sm:h-52 rounded-t-full bg-ominavy-900/10 transition-transform duration-500 ease-out"
          style={{ transform: 'translate(calc(var(--px) * 18px), calc(var(--py) * 10px))' }}
          aria-hidden="true"
        />

        {/* CTA content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-44 lg:pt-52 pb-16 sm:pb-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                id="footer-cta-heading"
                className="text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-tight drop-shadow-sm"
              >
                {t.footer.ctaTitleLead}{' '}
                <span className="font-extrabold text-omigold-300">{t.footer.ctaTitleHighlight}</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                {t.footer.ctaText}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-omiteal-800 font-bold text-sm uppercase tracking-wider shadow-[0_10px_30px_-8px_rgba(2,24,34,0.45)] hover:bg-omigold-300 hover:text-ominavy-900 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              >
                <span>{t.footer.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </button>
              <a
                href="https://omijaffna.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/50 text-white font-semibold text-sm hover:bg-white/15 hover:border-white transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              >
                <span>{t.footer.ctaSecondary}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Bottom bar ===== */}
      <div className="relative bg-gradient-to-r from-ominavy-700 via-[#0a4a8a] to-ominavy-600 text-white">
        <div className="absolute top-0 inset-x-0 h-px bg-white/15" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            {/* Brand */}
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollToTop(); }}
              className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <img
                src="/assets/oblate_youth_logo.jpg"
                alt=""
                className="h-10 w-10 object-contain rounded-xl bg-white p-0.5 shadow-sm"
                width="40"
                height="40"
                loading="lazy"
              />
              <span className="leading-tight">
                <span className="block font-bold text-sm">{t.siteTitle}</span>
                <span className="block text-[11px] text-white/70">OMI Jaffna Province</span>
              </span>
            </a>

            {/* Contact */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/85">
              <a href={`mailto:${footerContact.email}`} className="inline-flex items-center gap-1.5 hover:text-omigold-300 transition-colors">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                {footerContact.email}
              </a>
              <a href={`tel:${footerContact.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-omigold-300 transition-colors">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                {footerContact.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {footerContact.address}
              </span>
            </div>

            {/* Nav + social */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <nav aria-label="Footer navigation">
                <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-white/75">
                  {navLinks.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
                        className="relative hover:text-white transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-omigold-300 hover:after:w-full after:transition-all"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <ul className="flex items-center gap-2">
                {socialLinks.map((s) =>
                  s.href ? (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        title={s.label}
                        className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-ominavy-700 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <SocialIcon platform={s.platform} />
                      </a>
                    </li>
                  ) : (
                    <li key={s.id}>
                      <span
                        role="img"
                        aria-label={`${s.label} – ${t.footer.pendingLink}`}
                        title={`${s.label} – ${t.footer.pendingLink}`}
                        className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 text-white/40 border border-dashed border-white/25 cursor-help"
                      >
                        <SocialIcon platform={s.platform} />
                      </span>
                    </li>
                  )
                )}
                <li>
                  <button
                    type="button"
                    onClick={scrollToTop}
                    aria-label={t.footer.backToTop}
                    title={t.footer.backToTop}
                    className="group flex items-center justify-center w-9 h-9 rounded-full bg-omigold-400 text-ominavy-900 hover:bg-omigold-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-5 pt-4 border-t border-white/10 text-center text-[11px] text-white/60">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
