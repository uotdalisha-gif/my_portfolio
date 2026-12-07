import React, { useState } from 'react';
import { FileText, ArrowRight, MapPin, GraduationCap, CheckCircle2, ChevronDown } from 'lucide-react';
import { ScrambleText } from './ScrambleText';
import { TopographicCanvas } from './TopographicCanvas';
import { PROFILE_DATA, PROJECTS_DATA, CERTIFICATIONS_DATA, LANGUAGES_DATA, CORE_PILLARS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutProps {
  onNavigate: (id: string) => void;
  onOpenResume?: () => void;
  onCursorEnter?: (text: string, variant?: 'hover') => void;
  onCursorLeave?: () => void;
}

const HIGHLIGHTS = [
  { value: '4th Yr', label: 'CS Senior @ BBU', target: 'timeline' },
  { value: String(PROJECTS_DATA.length).padStart(2, '0'), label: 'Live Production App', target: 'portfolio' },
  { value: String(CERTIFICATIONS_DATA.length).padStart(2, '0'), label: 'Verified Credentials', target: 'portfolio' },
  { value: String(LANGUAGES_DATA.length).padStart(2, '0'), label: 'Fluent Languages', target: 'languages' }
];

export const About: React.FC<AboutProps> = ({
  onNavigate,
  onOpenResume,
  onCursorEnter,
  onCursorLeave
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.1 });
  const [openPillar, setOpenPillar] = useState<number>(0);

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-28 sm:py-36 bg-[var(--theme-bg-alt)] overflow-hidden border-t border-[var(--theme-border)] theme-transition"
    >
      {/* Interactive Topographic Lines */}
      <TopographicCanvas />

      <div className="container mx-auto px-6 max-w-6xl relative z-10 pointer-events-auto">
        {/* Section Heading */}
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4 border-b border-[var(--theme-border)] pb-6 reveal-base ${
            isVisible ? 'reveal-active' : ''
          }`}
          style={{ transitionDelay: '0.1s' }}
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#60a5fa] font-bold block mb-1">
              <ScrambleText text="// ABOUT ME" speed={25} />
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[var(--theme-text)] tracking-tight font-display">
              ABOUT ME <span className="text-[#60a5fa]">//</span> BACKGROUND
            </h2>
          </div>
          <p className="text-xs font-mono text-[var(--theme-text-muted)] max-w-sm sm:text-right">
            CS senior &amp; IT builder focused on practical web apps and reliable infrastructure.
          </p>
        </div>

        {/* Highlights Metric Strip (Real Verified Counts) */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 reveal-base ${
            isVisible ? 'reveal-active' : ''
          }`}
          style={{ transitionDelay: '0.15s' }}
        >
          {HIGHLIGHTS.map((stat) => (
            <button
              key={stat.label}
              type="button"
              onClick={() => onNavigate(stat.target)}
              onMouseEnter={() => onCursorEnter?.('VIEW', 'hover')}
              onMouseLeave={onCursorLeave}
              className="group text-left p-4 sm:p-5 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[#60a5fa]/50 hover:-translate-y-1 shadow-[var(--theme-surface-shadow)] transition-all duration-300 theme-transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-2xl sm:text-3xl font-black font-display text-[#60a5fa] leading-none">
                  {stat.value}
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--theme-text-muted)] opacity-0 group-hover:opacity-100 group-hover:text-[#60a5fa] group-hover:translate-x-0.5 transition-all" />
              </div>
              <div className="text-xs font-mono text-[var(--theme-text-muted)] group-hover:text-[var(--theme-text-secondary)] mt-2 transition-colors">
                {stat.label}
              </div>
            </button>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Academic & Personal Identity Anchor (5 cols) */}
          <div
            className={`lg:col-span-5 bg-[var(--theme-surface)] p-6 sm:p-8 rounded-3xl border border-[var(--theme-border)] shadow-[var(--theme-surface-shadow)] space-y-6 reveal-base theme-transition ${
              isVisible ? 'reveal-active' : ''
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            {/* Avatar & Status Header */}
            <div className="flex items-center gap-5 pb-6 border-b border-[var(--theme-border)]">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-white/20 bg-black shrink-0 shadow-lg">
                <img
                  src={PROFILE_DATA.avatarUrl || '/avatar.jpg'}
                  alt={PROFILE_DATA.name}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top contrast-105"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#141519]" />
              </div>

              <div>
                <span className="text-xs font-mono text-[#60a5fa] font-bold uppercase tracking-wider block">
                  IT Specialist &amp; Developer
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display mt-0.5 leading-tight">
                  {PROFILE_DATA.name}
                </h3>
                <span className="text-xs font-mono text-slate-400 block mt-0.5">
                  {PROFILE_DATA.nativeName}
                </span>
              </div>
            </div>

            {/* Academic & Location Info */}
            <div className="space-y-3 font-mono text-xs text-slate-300">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <GraduationCap className="w-4 h-4 text-[#60a5fa] mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-white text-sm">
                    {PROFILE_DATA.university}
                  </div>
                  <div className="text-slate-400 text-xs mt-0.5">
                    Bachelor of Computer Science (2022 - 2026)
                  </div>
                  <div className="text-[#60a5fa] text-[11px] mt-0.5">
                    {PROFILE_DATA.faculty}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <MapPin className="w-4 h-4 text-[#60a5fa] shrink-0" />
                <span className="text-slate-300">{PROFILE_DATA.location}</span>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-emerald-300 font-bold">
                  Open for Internship &amp; Full-Time Roles
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => (onOpenResume ? onOpenResume() : onNavigate('contact'))}
                onMouseEnter={() => onCursorEnter?.('RESUME', 'hover')}
                onMouseLeave={onCursorLeave}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#60a5fa] hover:bg-[#3b82f6] text-black font-bold font-mono text-xs transition-all shadow-md focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>View / Print Resume</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                onMouseEnter={() => onCursorEnter?.('PROJECTS', 'hover')}
                onMouseLeave={onCursorLeave}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs border border-white/10 hover:border-white/20 transition-all cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#60a5fa]" />
              </button>
            </div>
          </div>

          {/* Right Column: In-Depth Narrative & Core Pillars (7 cols) */}
          <div
            className={`lg:col-span-7 space-y-8 reveal-base ${
              isVisible ? 'reveal-active' : ''
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            {/* The Story & Vision */}
            <div className="bg-[var(--theme-surface)] p-6 sm:p-8 rounded-3xl border border-[var(--theme-border)] shadow-[var(--theme-surface-shadow)] space-y-4 theme-transition">
              <span className="text-xs font-mono font-bold text-[#60a5fa] uppercase tracking-wider block">
                // HOW I WORK
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-[var(--theme-text)] tracking-tight">
                Practical Code &amp; Reliable Systems
              </h3>
              <p className="text-[var(--theme-text-secondary)] text-sm sm:text-base leading-relaxed font-sans">
                {PROFILE_DATA.bio}
              </p>
              <p className="text-[var(--theme-text-secondary)] text-sm sm:text-base leading-relaxed font-sans pt-1">
                {PROFILE_DATA.secondaryBio}
              </p>
            </div>

            {/* Core Pillars — Interactive Expertise Accordion */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--theme-text-muted)]">
                  // WHAT I BUILD
                </span>
                <span className="text-xs font-mono text-[#60a5fa]">03 Disciplines</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {CORE_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isOpen = openPillar === idx;
                  return (
                    <div
                      key={pillar.number}
                      className={`rounded-2xl bg-[var(--theme-surface)] border transition-all duration-300 shadow-[var(--theme-surface-shadow)] theme-transition ${
                        isOpen ? 'border-[#60a5fa]/50' : 'border-[var(--theme-border)] hover:border-[#60a5fa]/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenPillar(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] rounded-2xl"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div
                            className={`p-3 rounded-xl border transition-colors shrink-0 ${
                              isOpen
                                ? 'bg-[#60a5fa] text-black border-[#60a5fa]'
                                : 'bg-white/5 border-[var(--theme-border-strong)] text-[#60a5fa]'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-mono text-[#60a5fa] font-bold block">
                              {pillar.number} · {pillar.tag}
                            </span>
                            <h4 className="font-display font-bold text-[var(--theme-text)] text-base sm:text-lg truncate">
                              {pillar.title}
                            </h4>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--theme-text-muted)] shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-[#60a5fa]' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 space-y-4 border-t border-[var(--theme-border)] mt-1">
                          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] font-sans leading-relaxed pt-4">
                            {pillar.description}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap gap-1.5">
                              {pillar.deliverables.map((item) => (
                                <span
                                  key={item}
                                  className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-black/5 dark:bg-white/5 border border-[var(--theme-border)] text-[var(--theme-text-secondary)]"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => onNavigate('portfolio')}
                              className="text-xs font-mono font-bold text-[#60a5fa] hover:underline inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>Featured Proof</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
