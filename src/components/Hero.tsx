import React, { useState, useRef } from 'react';
import { ArrowRight, HeartHandshake, ShieldCheck, Sparkles, MapPin, Play, Pause } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface HeroProps {
  currentLang: Language;
}

export const Hero: React.FC<HeroProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
    }
  };

  return (
    <section
      id="hero"
      aria-label="Welcome and Overview"
      className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden bg-ominavy-950 text-white py-16 sm:py-20 lg:py-28"
    >
      {/* 1. Full-Frame Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/youth_hero.jpg"
          className="w-full h-full object-cover object-center scale-105 transform motion-safe:transition-transform duration-700"
        >
          <source
            src="/assets/hero_video.mp4?v=2"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* 2. Full-Frame Blue Theme Gradient Overlay across the entire hero video frame */}
      {/* Bit dark at the bottom and smoothly lowers towards the top for optimal video visibility & text highlight */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#021822]/85 via-[#062c3c]/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#021822]/60 via-[#062c3c]/25 to-transparent"
        aria-hidden="true"
      />

      {/* 3. Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-start">
        <div className="max-w-3xl flex flex-col items-start text-left">
          
          {/* Pill Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-omiteal-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-omigold-400" aria-hidden="true" />
            <span>{t.hero.tag}</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-4 drop-shadow-lg">
            <span className="block text-omiteal-400">{t.hero.title}</span>
            <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-white/95 block mt-2 drop-shadow-md">
              {t.siteSubTitle}
            </span>
          </h1>

          {/* Oblate Latin Motto Banner */}
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 backdrop-blur-md border-l-4 border-omigold-400 text-xs sm:text-sm mb-6 text-white shadow-md">
            <span className="font-serif italic font-semibold text-omigold-300">{t.latinMotto}</span>
            <span className="text-white/40 hidden sm:inline">•</span>
            <span className="text-white/90">{t.latinMeaning}</span>
          </div>

          {/* Subtitle / Intro Copy */}
          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mb-8 drop-shadow-md">
            {t.hero.subtitle}
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => handleScrollTo('#activities')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-omiteal-500 hover:bg-omiteal-400 text-white font-semibold text-sm sm:text-base shadow-xl shadow-omiteal-500/30 transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-omiteal-400 focus:ring-offset-2 focus:ring-offset-ominavy-950"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleScrollTo('#contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/30 shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ominavy-950"
            >
              <HeartHandshake className="w-4 h-4 text-omigold-400" aria-hidden="true" />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </div>

          {/* Quick Pillars/Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 pt-6 border-t border-white/20 w-full text-xs text-white/90 drop-shadow">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-omiteal-300 shrink-0" aria-hidden="true" />
              <span>{t.hero.quickStat1}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-omigold-400 shrink-0" aria-hidden="true" />
              <span>{t.hero.quickStat2}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-omiteal-300 shrink-0" aria-hidden="true" />
              <span>{t.hero.quickStat3}</span>
            </div>
          </div>

        </div>
      </div>

      {/* 4. Ambient Video Play/Pause Toggle in bottom-right corner */}
      <div className="absolute bottom-5 right-5 z-20">
        <button
          type="button"
          onClick={toggleVideoPlayback}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ominavy-900/80 hover:bg-ominavy-900 text-white/90 hover:text-white border border-white/20 backdrop-blur-md text-xs font-medium transition-all shadow-lg focus:outline-none focus:ring-2 focus:ring-omiteal-400"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 text-omiteal-400" />
              <span className="hidden sm:inline">Pause Video</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-omigold-400 fill-current" />
              <span className="hidden sm:inline">Play Video</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
