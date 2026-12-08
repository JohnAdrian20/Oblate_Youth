import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Church,
  Compass,
  Cross,
  Eye,
  Flag,
  Flame,
  Globe2,
  HandHeart,
  Handshake,
  Heart,
  HeartHandshake,
  Info,
  LayoutGrid,
  MapPinned,
  Megaphone,
  Pause,
  Play,
  Quote,
  ShieldAlert,
  Smartphone,
  Smile,
  Sparkles,
  Sun,
  Target,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Language } from '../types';
import {
  CharismStep,
  CoreValueIcon,
  IdentityPillar,
  Localized,
  ObjectiveIcon,
  ObjectiveTheme,
  ValueAccent,
  charismSteps,
  coreValues,
  identityPillars,
  joyfulGiversUi as ui,
  missionKeywords,
  missionStatement,
  objectiveThemes,
  objectives,
  statementStatus,
} from '../data/joyfulGivers';
import { Reveal, useInView } from './Reveal';

interface JoyfulGiversProps {
  currentLang: Language;
}

/* ---------- Icon & colour maps (kept literal so Tailwind scans every class) ---------- */

const pillarIcons: Record<IdentityPillar['id'], LucideIcon> = {
  serve: HeartHandshake,
  share: Sparkles,
  support: HandHeart,
  lead: Compass,
};

const valueIcons: Record<CoreValueIcon, LucideIcon> = {
  faith: Cross,
  love: Heart,
  unity: Users,
  service: HandHeart,
  leadership: Flag,
  solidarity: Handshake,
  joy: Smile,
};

const objectiveIcons: Record<ObjectiveIcon, LucideIcon> = {
  formation: BookOpen,
  humanitarian: HeartHandshake,
  peace: Globe2,
  volunteer: HandHeart,
  leadership: Megaphone,
  activities: Trophy,
  digital: Smartphone,
  challenges: ShieldAlert,
  sharing: MapPinned,
};

const charismIcons: Record<CharismStep['id'], LucideIcon> = {
  founder: Flame,
  province: Church,
  'joyful-givers': Sun,
};

const accentClasses: Record<ValueAccent, { solid: string; soft: string; text: string; ring: string; dot: string }> = {
  teal: {
    solid: 'bg-omiteal-600 text-white',
    soft: 'bg-omiteal-50 text-omiteal-700 border-omiteal-200',
    text: 'text-omiteal-700',
    ring: 'ring-omiteal-300',
    dot: 'bg-omiteal-500',
  },
  gold: {
    solid: 'bg-omigold-400 text-ominavy-900',
    soft: 'bg-omigold-100 text-omigold-800 border-omigold-300',
    text: 'text-omigold-700',
    ring: 'ring-omigold-300',
    dot: 'bg-omigold-500',
  },
  navy: {
    solid: 'bg-ominavy-700 text-white',
    soft: 'bg-ominavy-100 text-ominavy-700 border-ominavy-200',
    text: 'text-ominavy-700',
    ring: 'ring-ominavy-300',
    dot: 'bg-ominavy-700',
  },
};

const themeClasses: Record<ObjectiveTheme, { tag: string; icon: string; bar: string }> = {
  formation: {
    tag: 'bg-ominavy-100 text-ominavy-700',
    icon: 'bg-ominavy-700 text-white',
    bar: 'from-ominavy-600 to-omiteal-500',
  },
  service: {
    tag: 'bg-omiteal-50 text-omiteal-700',
    icon: 'bg-omiteal-600 text-white',
    bar: 'from-omiteal-600 to-omiteal-400',
  },
  unity: {
    tag: 'bg-omigold-100 text-omigold-800',
    icon: 'bg-omigold-400 text-ominavy-900',
    bar: 'from-omigold-500 to-omigold-300',
  },
  skills: {
    tag: 'bg-omiteal-50 text-omiteal-700',
    icon: 'bg-omiteal-700 text-white',
    bar: 'from-omiteal-700 to-ominavy-600',
  },
  action: {
    tag: 'bg-ominavy-100 text-ominavy-700',
    icon: 'bg-ominavy-600 text-white',
    bar: 'from-ominavy-700 to-omigold-500',
  },
};

/* Wheel geometry for the seven values (desktop) */
const WHEEL_SIZE = 480;
const WHEEL_RADIUS = 180;
const wheelPoint = (i: number) => {
  const angle = (-90 + (i * 360) / coreValues.length) * (Math.PI / 180);
  return {
    x: WHEEL_SIZE / 2 + WHEEL_RADIUS * Math.cos(angle),
    y: WHEEL_SIZE / 2 + WHEEL_RADIUS * Math.sin(angle),
  };
};

const SectionEyebrow: React.FC<{ children: React.ReactNode; tone?: 'teal' | 'gold' | 'light' }> = ({
  children,
  tone = 'teal',
}) => {
  const tones = {
    teal: 'bg-omiteal-50 border-omiteal-200 text-omiteal-700',
    gold: 'bg-omigold-100 border-omigold-300 text-omigold-800',
    light: 'bg-white/10 border-white/25 text-omigold-300',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-xs sm:text-sm font-semibold uppercase tracking-wider ${tones[tone]}`}
    >
      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
      {children}
    </span>
  );
};

export const JoyfulGivers: React.FC<JoyfulGiversProps> = ({ currentLang }) => {
  const pick = (l: Localized) => l[currentLang];

  /* Mission keyword highlight */
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const [pinnedKey, setPinnedKey] = useState<string | null>(null);
  const activeKey = hoverKey ?? pinnedKey;

  /* Core values interactive state + optional auto-rotate + full-matrix toggle */
  const [activeValue, setActiveValue] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [showAllValues, setShowAllValues] = useState(false);

  useEffect(() => {
    if (!autoCycle || showAllValues) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveValue((prev) => (prev + 1) % coreValues.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoCycle, showAllValues]);

  const value = coreValues[activeValue];
  const ValueIcon = valueIcons[value.id];

  const selectValue = (index: number, pauseAuto = true, focusPrefix?: string) => {
    const next = (index + coreValues.length) % coreValues.length;
    if (pauseAuto) setAutoCycle(false);
    setActiveValue(next);
    if (focusPrefix) document.getElementById(`${focusPrefix}-${next}`)?.focus();
  };

  const handleTabKeys = (prefix: string) => (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      selectValue(activeValue + 1, true, prefix);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      selectValue(activeValue - 1, true, prefix);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectValue(0, true, prefix);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectValue(coreValues.length - 1, true, prefix);
    }
  };

  /* Objectives filter */
  const [theme, setTheme] = useState<ObjectiveTheme | 'all'>('all');
  const visibleObjectives = theme === 'all' ? objectives : objectives.filter((o) => o.theme === theme);

  /* Charism connector line & interactive step highlight */
  const [flowRef, flowInView] = useInView<HTMLDivElement>(0.25);
  const [activeCharismStep, setActiveCharismStep] = useState<number>(2);

  return (
    <section
      id="about"
      aria-labelledby="charism-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8fdfe] to-[#eef6f8]/60 py-16 lg:py-24"
    >
      <span id="charism" className="sr-only" aria-hidden="true" />
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute -top-32 right-[-10rem] w-[32rem] h-[32rem] rounded-full bg-omiteal-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[42%] left-[-12rem] w-[28rem] h-[28rem] rounded-full bg-omigold-200/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        {/* ================= 1. Special Identity of Joyful Givers ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <Reveal>
              <SectionEyebrow>{pick(ui.tag)}</SectionEyebrow>
              <h2
                id="charism-heading"
                className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ominavy-900 tracking-tight leading-tight"
              >
                {pick(ui.title)}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-ominavy-700 leading-relaxed">{pick(ui.identity)}</p>
            </Reveal>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {identityPillars.map((p, i) => {
                const Icon = pillarIcons[p.id];
                return (
                  <Reveal as="li" key={p.id} delay={100 + i * 85}>
                    <div className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-ominavy-100 shadow-omi-card hover:shadow-omi hover:border-omiteal-300 hover:-translate-y-0.5 transition-all duration-300">
                      <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-omiteal-50 text-omiteal-700 group-hover:bg-omiteal-600 group-hover:text-white group-hover:rotate-6 transition-all duration-300 shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-ominavy-900">{pick(p.label)}</span>
                    </div>
                  </Reveal>
                );
              })}
            </ul>

            {statementStatus === 'recommended' && (
              <Reveal delay={450}>
                <p className="mt-6 inline-flex items-start gap-2 px-3.5 py-2 rounded-xl bg-omigold-50 border border-omigold-300 text-omigold-800 text-xs font-medium">
                  <Info className="w-4 h-4 shrink-0 mt-px text-omigold-700" aria-hidden="true" />
                  <span>{pick(ui.pendingNotice)}</span>
                </p>
              </Reveal>
            )}
          </div>

          {/* Emblem with animated sunburst halo */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <Reveal className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
              <div
                className="absolute -inset-4 rounded-full opacity-65 blur-xl animate-spin-slow"
                style={{ background: 'conic-gradient(from 0deg, #ffcf4a, #17b3c6, #0b3d91, #ffcf4a)' }}
                aria-hidden="true"
              />
              <div
                className="absolute -inset-1.5 rounded-full border-2 border-dashed border-omiteal-300/80 animate-spin-reverse-slow"
                aria-hidden="true"
              />
              <div className="relative w-full h-full rounded-full bg-white shadow-2xl ring-8 ring-white/80 overflow-hidden animate-float">
                <img
                  src="/assets/oblate_youth_logo.jpg"
                  alt="Oblate Youth of Jaffna Province – Joyful Givers emblem"
                  className="w-full h-full object-contain p-3"
                  width="320"
                  height="320"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* ================= 2. Vision & Mission ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          {/* Vision Statement */}
          <Reveal className="lg:col-span-2">
            <article className="group relative h-full overflow-hidden rounded-[2rem] p-7 sm:p-9 text-white shadow-xl bg-gradient-to-br from-ominavy-800 via-ominavy-700 to-omiteal-700 flex flex-col justify-between">
              <div
                className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-omigold-400/20 blur-2xl group-hover:scale-125 transition-transform duration-700"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -left-10 bottom-0 w-44 h-44 rounded-full bg-omiteal-400/20 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 backdrop-blur ring-1 ring-white/25">
                      <Eye className="w-6 h-6 text-omigold-300" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-omigold-300 block">01</span>
                      <h3 className="text-xl font-bold">{pick(ui.visionLabel)}</h3>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs font-medium text-omiteal-200">{pick(ui.visionCaption)}</p>
                <Quote className="mt-6 w-9 h-9 text-omigold-300/60" aria-hidden="true" />
                <p className="mt-2 text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-white">
                  “{pick(ui.vision)}”
                </p>
              </div>

              <div className="relative mt-8 pt-5 border-t border-white/15 flex items-center justify-between text-xs text-white/80">
                <span>Joyful Givers · Oblate Youth</span>
                <span className="h-1.5 w-14 rounded-full bg-omigold-400 group-hover:w-24 transition-all duration-500" aria-hidden="true" />
              </div>
            </article>
          </Reveal>

          {/* Mission Statement with interactive keyword spotlight */}
          <Reveal className="lg:col-span-3" delay={120}>
            <article className="relative h-full rounded-[2rem] p-7 sm:p-9 bg-white border border-ominavy-100 shadow-omi flex flex-col justify-between">
              <div
                className="absolute top-0 left-10 right-10 h-1 rounded-b-full bg-gradient-to-r from-omiteal-500 via-omigold-400 to-ominavy-600"
                aria-hidden="true"
              />
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-omiteal-50 text-omiteal-700 ring-1 ring-omiteal-200">
                    <Target className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-omiteal-600 block">02</span>
                    <h3 className="text-xl font-bold text-ominavy-900">{pick(ui.missionLabel)}</h3>
                  </div>
                </div>
                <p className="mt-2 text-xs text-ominavy-500">{pick(ui.missionCaption)}</p>

                <blockquote className="mt-6 text-base sm:text-lg lg:text-xl leading-relaxed text-ominavy-800">
                  “
                  {missionStatement[currentLang].map((seg, i) =>
                    seg.keyword ? (
                      <mark
                        key={i}
                        onMouseEnter={() => setHoverKey(seg.keyword!)}
                        onMouseLeave={() => setHoverKey(null)}
                        onClick={() => setPinnedKey((p) => (p === seg.keyword ? null : seg.keyword!))}
                        className={`cursor-pointer rounded-md px-1 py-0.5 transition-all duration-300 ${
                          activeKey === seg.keyword
                            ? 'bg-omigold-200 text-ominavy-900 font-bold shadow-sm'
                            : 'bg-omiteal-50/70 text-omiteal-800 font-semibold underline decoration-omiteal-400/70 decoration-dotted underline-offset-4 hover:bg-omigold-100'
                        }`}
                      >
                        {seg.text}
                      </mark>
                    ) : (
                      <React.Fragment key={i}>{seg.text}</React.Fragment>
                    )
                  )}
                  ”
                </blockquote>
              </div>

              <div className="mt-7 pt-5 border-t border-ominavy-100">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ominavy-400 mb-3">
                  {pick(ui.missionHint)}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                  {(['action', 'fosters'] as const).map((group) => (
                    <div key={group}>
                      <p className="text-xs font-bold text-ominavy-700 mb-2">
                        {pick(group === 'action' ? ui.missionGroupAction : ui.missionGroupFosters)}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {missionKeywords
                          .filter((k) => k.group === group)
                          .map((k) => {
                            const isActive = activeKey === k.id;
                            return (
                              <button
                                key={k.id}
                                type="button"
                                aria-pressed={pinnedKey === k.id}
                                onMouseEnter={() => setHoverKey(k.id)}
                                onMouseLeave={() => setHoverKey(null)}
                                onFocus={() => setHoverKey(k.id)}
                                onBlur={() => setHoverKey(null)}
                                onClick={() => setPinnedKey((p) => (p === k.id ? null : k.id))}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-omiteal-500 ${
                                  isActive
                                    ? group === 'action'
                                      ? 'bg-omiteal-600 border-omiteal-600 text-white scale-105 shadow-md'
                                      : 'bg-omigold-400 border-omigold-400 text-ominavy-900 scale-105 shadow-md'
                                    : 'bg-white border-ominavy-200 text-ominavy-700 hover:border-omiteal-400 hover:bg-omiteal-50/50'
                                }`}
                              >
                                {pick(k.label)}
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* ================= 3. Seven Core Values of Joyful Givers ================= */}
        <Reveal>
          <div className="relative rounded-[2rem] bg-white border border-ominavy-100 shadow-omi overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.035]"
              style={{ backgroundImage: 'radial-gradient(#0b3d91 1px, transparent 1px)', backgroundSize: '22px 22px' }}
              aria-hidden="true"
            />
            <div className="relative p-6 sm:p-10 lg:p-12">
              {/* Top header bar with interactive view toggle & autoplay control */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-ominavy-100">
                <div>
                  <SectionEyebrow tone="gold">{pick(ui.valuesTag)}</SectionEyebrow>
                  <h3 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ominavy-900 tracking-tight">
                    {pick(ui.valuesTitle)}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-ominavy-600">{pick(ui.valuesLead)}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!showAllValues && (
                    <button
                      type="button"
                      onClick={() => setAutoCycle((prev) => !prev)}
                      aria-pressed={autoCycle}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-ominavy-200 text-ominavy-700 bg-white hover:border-omiteal-400 hover:text-omiteal-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-omiteal-500"
                    >
                      {autoCycle ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-omiteal-600" aria-hidden="true" />
                          <span>{currentLang === 'en' ? 'Auto' : 'தானியங்கி'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-omigold-600 fill-current" aria-hidden="true" />
                          <span>{currentLang === 'en' ? 'Play' : 'இயக்கு'}</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowAllValues((prev) => !prev)}
                    aria-pressed={showAllValues}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-omiteal-500 ${
                      showAllValues
                        ? 'bg-ominavy-800 text-white border-ominavy-800 shadow-sm'
                        : 'bg-omiteal-50 text-omiteal-800 border-omiteal-200 hover:bg-omiteal-100'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {showAllValues
                        ? currentLang === 'en'
                          ? 'Interactive Wheel'
                          : 'சக்கரக் காட்சி'
                        : currentLang === 'en'
                          ? 'View All 7'
                          : 'ஏழையும் காண்க'}
                    </span>
                  </button>
                </div>
              </div>

              {showAllValues ? (
                /* Full 7-value overview grid (mirrors the reference table with rich cards) */
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-up">
                  {coreValues.map((v, idx) => {
                    const Icon = valueIcons[v.id];
                    const a = accentClasses[v.accent];
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setActiveValue(idx);
                          setShowAllValues(false);
                          setAutoCycle(false);
                        }}
                        className="group text-left p-5 rounded-3xl bg-gradient-to-br from-[#f8fdfe] to-white border border-ominavy-100 hover:border-omiteal-300 shadow-omi-card hover:shadow-omi hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-omiteal-500"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl ${a.solid} shadow-sm group-hover:scale-110 transition-transform`}>
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <span className="text-xs font-extrabold text-ominavy-300 tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>
                        <h4 className={`mt-4 text-lg font-extrabold ${a.text}`}>{pick(v.name)}</h4>
                        <p className="mt-1.5 text-sm text-ominavy-700 leading-relaxed">{pick(v.meaning)}</p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Interactive Spotlight + Orbital Value Wheel */
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  {/* Left: Active Value Spotlight + Quick 7-Value Selector List */}
                  <div className="lg:col-span-6">
                    {/* Mobile / tablet tab chips */}
                    <div
                      role="tablist"
                      aria-label={pick(ui.valuesTag)}
                      onKeyDown={handleTabKeys('value-chip')}
                      className="lg:hidden mb-5 flex flex-wrap gap-2"
                    >
                      {coreValues.map((v, i) => {
                        const Icon = valueIcons[v.id];
                        const selected = i === activeValue;
                        const a = accentClasses[v.accent];
                        return (
                          <button
                            key={v.id}
                            id={`value-chip-${i}`}
                            role="tab"
                            type="button"
                            aria-selected={selected}
                            aria-controls="value-panel"
                            tabIndex={selected ? 0 : -1}
                            onClick={() => selectValue(i)}
                            className={`inline-flex items-center gap-1.5 py-2 px-3.5 rounded-full text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-omiteal-500 ${
                              selected
                                ? `${a.solid} shadow-md scale-105`
                                : 'bg-ominavy-50 text-ominavy-700 hover:bg-omiteal-50'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{pick(v.name)}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Featured active value card */}
                    <div
                      id="value-panel"
                      role="tabpanel"
                      aria-live="polite"
                      className="relative rounded-3xl border border-ominavy-100 bg-gradient-to-br from-[#f8fdfe] via-white to-omiteal-50/40 p-6 sm:p-8 shadow-sm"
                    >
                      <div key={`${value.id}-${currentLang}`} className="animate-fade-up">
                        <div className="flex items-center justify-between gap-4">
                          <span
                            className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${accentClasses[value.accent].solid} shadow-lg`}
                          >
                            <ValueIcon className="w-7 h-7" aria-hidden="true" />
                          </span>
                          <span
                            className="text-4xl font-extrabold text-ominavy-100 tabular-nums select-none"
                            aria-hidden="true"
                          >
                            {String(activeValue + 1).padStart(2, '0')}
                            <span className="text-lg text-ominavy-300">/07</span>
                          </span>
                        </div>
                        <h4 className={`mt-5 text-2xl sm:text-3xl font-extrabold ${accentClasses[value.accent].text}`}>
                          {pick(value.name)}
                        </h4>
                        <p className="mt-2.5 text-base sm:text-lg text-ominavy-800 leading-relaxed font-medium">
                          {pick(value.meaning)}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-ominavy-100 flex items-center justify-between gap-4">
                        <div className="flex gap-1.5" aria-hidden="true">
                          {coreValues.map((v, i) => (
                            <button
                              key={v.id}
                              type="button"
                              tabIndex={-1}
                              onClick={() => selectValue(i)}
                              className={`h-2 rounded-full transition-all duration-300 ${
                                i === activeValue ? 'w-8 bg-omiteal-500' : 'w-2 bg-ominavy-200 hover:bg-ominavy-300'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => selectValue(activeValue - 1)}
                            aria-label={pick(ui.previous)}
                            className="w-10 h-10 rounded-full border border-ominavy-200 text-ominavy-700 flex items-center justify-center hover:bg-omiteal-600 hover:text-white hover:border-omiteal-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-omiteal-500"
                          >
                            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => selectValue(activeValue + 1)}
                            aria-label={pick(ui.next)}
                            className="w-10 h-10 rounded-full bg-omiteal-600 text-white flex items-center justify-center hover:bg-omiteal-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-omiteal-500 focus-visible:ring-offset-2"
                          >
                            <ChevronRight className="w-5 h-5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Compact interactive list of all 7 values & meanings on desktop */}
                    <div className="hidden sm:grid grid-cols-1 gap-1.5 mt-4">
                      {coreValues.map((v, idx) => {
                        const selected = idx === activeValue;
                        const a = accentClasses[v.accent];
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => selectValue(idx)}
                            onMouseEnter={() => selectValue(idx, false)}
                            className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl text-left transition-all duration-200 ${
                              selected
                                ? 'bg-ominavy-900 text-white shadow-sm'
                                : 'bg-ominavy-50/50 hover:bg-omiteal-50/70 text-ominavy-800'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 shrink-0">
                              <span
                                className={`w-2 h-2 rounded-full ${selected ? 'bg-omigold-400' : a.dot}`}
                                aria-hidden="true"
                              />
                              <span className="text-xs sm:text-sm font-bold">{pick(v.name)}</span>
                            </span>
                            <span
                              className={`text-xs truncate ${
                                selected ? 'text-white/85' : 'text-ominavy-500'
                              }`}
                            >
                              {pick(v.meaning)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Desktop Orbital Value Wheel */}
                  <div className="hidden lg:flex lg:col-span-6 justify-center">
                    <div className="relative" style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}>
                      <div
                        className="absolute rounded-full border-2 border-dashed border-omiteal-200 animate-spin-slow"
                        style={{ inset: WHEEL_SIZE / 2 - WHEEL_RADIUS }}
                        aria-hidden="true"
                      />
                      <svg className="absolute inset-0" width={WHEEL_SIZE} height={WHEEL_SIZE} aria-hidden="true">
                        {coreValues.map((v, i) => {
                          const p = wheelPoint(i);
                          const selected = i === activeValue;
                          return (
                            <line
                              key={v.id}
                              x1={WHEEL_SIZE / 2}
                              y1={WHEEL_SIZE / 2}
                              x2={p.x}
                              y2={p.y}
                              stroke={selected ? '#17b3c6' : '#d9e6f0'}
                              strokeWidth={selected ? 3 : 1.5}
                              strokeDasharray={selected ? '0' : '4 6'}
                              style={{ transition: 'stroke 0.3s, stroke-width 0.3s' }}
                            />
                          );
                        })}
                      </svg>

                      {/* Centre Hub */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-gradient-to-br from-ominavy-800 via-[#0a4a8a] to-omiteal-700 shadow-2xl ring-8 ring-white flex items-center justify-center text-center text-white">
                        <div key={`${value.id}-${currentLang}-c`} className="animate-fade-up px-4">
                          <ValueIcon className="w-9 h-9 mx-auto text-omigold-300" aria-hidden="true" />
                          <p className="mt-2 text-xl font-extrabold leading-tight">{pick(value.name)}</p>
                          <p className="mt-1 text-[10px] uppercase tracking-widest text-white/75">
                            0{activeValue + 1} · Joyful Givers
                          </p>
                        </div>
                      </div>

                      {/* 7 Orbital Value Nodes */}
                      <div role="tablist" aria-label={pick(ui.valuesTag)} onKeyDown={handleTabKeys('value-wheel')}>
                        {coreValues.map((v, i) => {
                          const Icon = valueIcons[v.id];
                          const p = wheelPoint(i);
                          const selected = i === activeValue;
                          const a = accentClasses[v.accent];
                          return (
                            <button
                              key={v.id}
                              id={`value-wheel-${i}`}
                              role="tab"
                              type="button"
                              aria-selected={selected}
                              aria-controls="value-panel"
                              tabIndex={selected ? 0 : -1}
                              onClick={() => selectValue(i)}
                              onMouseEnter={() => selectValue(i, false)}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 w-[6.5rem] h-[6.5rem] rounded-full flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-omiteal-300 ${
                                selected
                                  ? `${a.solid} scale-110 shadow-xl ring-4 ${a.ring}`
                                  : 'bg-white text-ominavy-700 border border-ominavy-100 shadow-omi-card hover:scale-105 hover:border-omiteal-300'
                              }`}
                              style={{ left: p.x, top: p.y }}
                            >
                              <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                              <span className="px-1.5 text-center leading-tight">{pick(v.name)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* ================= 4. Nine Key Objectives ================= */}
        <div>
          <Reveal className="text-center max-w-3xl mx-auto">
            <SectionEyebrow>{pick(ui.objectivesTag)}</SectionEyebrow>
            <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ominavy-900 tracking-tight">
              {pick(ui.objectivesTitle)}
            </h3>
          </Reveal>

          <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label={pick(ui.objectivesTag)}>
            {[{ id: 'all' as const, label: ui.filterAll }, ...objectiveThemes].map((f) => {
              const count = f.id === 'all' ? objectives.length : objectives.filter((o) => o.theme === f.id).length;
              const selected = theme === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTheme(f.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-omiteal-500 ${
                    selected
                      ? 'bg-omiteal-600 text-white shadow-md'
                      : 'bg-white text-ominavy-700 border border-ominavy-200 hover:bg-omiteal-50 hover:border-omiteal-300'
                  }`}
                >
                  <span>{pick(f.label)}</span>
                  <span
                    className={`min-w-[1.25rem] px-1.5 py-0.5 rounded-full text-[11px] leading-none ${
                      selected ? 'bg-white/25 text-white' : 'bg-ominavy-100 text-ominavy-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <ul key={theme} className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleObjectives.map((o, i) => {
              const Icon = objectiveIcons[o.icon];
              const tc = themeClasses[o.theme];
              const number = objectives.findIndex((x) => x.id === o.id) + 1;
              const themeLabel = objectiveThemes.find((t) => t.id === o.theme)!.label;
              return (
                <li key={o.id} className="animate-fade-up" style={{ animationDelay: `${i * 65}ms` }}>
                  <article className="group relative h-full overflow-hidden rounded-3xl bg-white border border-ominavy-100 p-6 shadow-omi-card hover:shadow-omi-hover hover:border-omiteal-200 hover:-translate-y-1 transition-all duration-300">
                    <span
                      className={`absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${tc.bar} transition-all duration-500`}
                      aria-hidden="true"
                    />
                    <span
                      className="absolute right-5 top-3 text-5xl font-extrabold text-ominavy-50 group-hover:text-omiteal-50 tabular-nums select-none transition-colors"
                      aria-hidden="true"
                    >
                      {String(number).padStart(2, '0')}
                    </span>
                    <div className="relative">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${tc.icon} shadow-md group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 shrink-0`}
                        >
                          <Icon className="w-6 h-6" aria-hidden="true" />
                        </span>
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${tc.tag}`}>
                          {pick(themeLabel)}
                        </span>
                      </div>
                      <h4 className="mt-4 text-lg font-bold text-ominavy-900 group-hover:text-omiteal-700 transition-colors">
                        {pick(o.title)}
                      </h4>
                      <p className="mt-2 text-sm text-ominavy-600 leading-relaxed">{pick(o.text)}</p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ================= 5. Connection with the Oblate Charism ================= */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#021822] via-ominavy-800 to-[#06394a] text-white p-6 sm:p-10 lg:p-14 shadow-2xl">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{ backgroundImage: 'radial-gradient(#ffcf4a 1px, transparent 1px)', backgroundSize: '26px 26px' }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-omiteal-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-omigold-400/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative text-center max-w-3xl mx-auto">
              <SectionEyebrow tone="light">{pick(ui.charismTag)}</SectionEyebrow>
              <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {pick(ui.charismTitle)}
              </h3>
            </div>

            <div ref={flowRef} className="relative mt-12">
              {/* Connector: horizontal on desktop, vertical on mobile */}
              <div className="hidden lg:block absolute top-8 left-[16.66%] right-[16.66%] h-0.5 bg-white/15" aria-hidden="true">
                <div
                  className="h-full bg-gradient-to-r from-omigold-400 via-omiteal-400 to-omigold-400 origin-left transition-transform duration-[1500ms] ease-out"
                  style={{ transform: `scaleX(${flowInView ? 1 : 0})` }}
                />
              </div>
              <div className="lg:hidden absolute left-8 top-8 bottom-8 w-0.5 bg-white/15" aria-hidden="true">
                <div
                  className="w-full h-full bg-gradient-to-b from-omigold-400 via-omiteal-400 to-omigold-400 origin-top transition-transform duration-[1500ms] ease-out"
                  style={{ transform: `scaleY(${flowInView ? 1 : 0})` }}
                />
              </div>

              <ol className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-8">
                {charismSteps.map((s, i) => {
                  const Icon = charismIcons[s.id];
                  const isSelected = activeCharismStep === i;
                  const isProvince = s.id === 'province';
                  return (
                    <li
                      key={s.id}
                      onMouseEnter={() => setActiveCharismStep(i)}
                      onFocus={() => setActiveCharismStep(i)}
                      onClick={() => setActiveCharismStep(i)}
                      className={`flex lg:flex-col lg:items-center lg:text-center gap-5 cursor-pointer transition-all duration-700 ${
                        flowInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                      }`}
                      style={{ transitionDelay: `${250 + i * 320}ms` }}
                    >
                      <span
                        className={`relative z-10 shrink-0 flex items-center justify-center w-16 h-16 rounded-full ring-4 ring-[#021822] transition-transform duration-300 ${
                          isSelected
                            ? 'bg-omigold-400 text-ominavy-900 scale-110'
                            : 'bg-omiteal-600 text-white hover:scale-105'
                        } shadow-lg`}
                      >
                        <Icon className="w-7 h-7" aria-hidden="true" />
                        {isSelected && (
                          <span
                            className="absolute inset-0 rounded-full bg-omigold-400/60 animate-ping-slow"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <div
                        className={`flex-1 w-full rounded-3xl border backdrop-blur-sm p-5 sm:p-6 transition-all duration-300 ${
                          isSelected
                            ? 'bg-white/[0.12] border-omigold-400/60 shadow-xl -translate-y-1'
                            : 'bg-white/[0.06] border-white/10 hover:bg-white/[0.1] hover:border-white/20'
                        }`}
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-omiteal-300">
                          {pick(s.eyebrow)}
                        </p>
                        <h4 className="mt-1.5 text-lg sm:text-xl font-bold text-white">{pick(s.title)}</h4>
                        {s.quote && (
                          <div className="mt-3 px-3.5 py-2.5 rounded-2xl bg-omigold-400/15 border border-omigold-400/30">
                            <span className="block text-[10px] font-bold uppercase tracking-widest text-omigold-300 mb-0.5">
                              {pick(ui.provinceVisionLabel)}
                            </span>
                            <p className="text-sm sm:text-base font-semibold italic text-omigold-200">
                              {pick(s.quote)}
                            </p>
                          </div>
                        )}
                        <p className={`mt-3 text-sm leading-relaxed ${isProvince ? 'text-white/90 font-medium' : 'text-white/80'}`}>
                          {pick(s.body)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
