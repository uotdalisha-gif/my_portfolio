import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDown, FileText } from 'lucide-react';
import { ScrambleText } from './ScrambleText';
import { LanyardCard } from './LanyardCard';
import { PROFILE_DATA, FEATURED_TECH, ROTATING_ROLES } from '../data/portfolioData';

interface HeroProps {
  onNavigate: (id: string) => void;
  onOpenResume?: () => void;
  onOpenCommandPalette?: () => void;
  onCursorEnter?: (text: string, variant?: 'hover' | 'drag') => void;
  onCursorLeave?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onNavigate,
  onOpenResume,
  onOpenCommandPalette,
  onCursorEnter,
  onCursorLeave
}) => {
  const [mounted, setMounted] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] pt-24 sm:pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[var(--theme-bg)] theme-transition"
    >
      {/* Soft ambient radial glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/5 rounded-full bg-[#60a5fa] blur-[160px] animate-blob"
          style={{ width: '60vw', height: '60vh', opacity: 0.06 }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 rounded-full bg-[#818cf8] blur-[180px] animate-blob-delayed"
          style={{ width: '45vw', height: '45vh', opacity: 0.05 }}
        />
      </div>

      <div className="container mx-auto px-6 max-w-6xl z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-5">
            {/* Editorial Eyebrow */}
            <div
              className={`inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[var(--theme-text-muted)] transition-all duration-700 ease-out ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span>COLLECTION &apos;26</span>
              <span className="text-[#60a5fa] font-semibold">@UOTDALISHA</span>
            </div>

            {/* Large Display Name + Italic Serif Role */}
            <div
              className={`space-y-2 transition-all duration-700 ease-out ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <h1
                className="text-[var(--theme-text)] font-bold tracking-tight font-display leading-[1.03] text-[clamp(2.85rem,6.5vw,5.5rem)]"
                style={{ letterSpacing: '-0.02em' }}
              >
                <ScrambleText text={PROFILE_DATA.name} className="text-[var(--theme-text)]" speed={30} />
              </h1>

              <h2 className="text-xl sm:text-3xl text-[var(--theme-text-secondary)] flex flex-wrap items-baseline gap-x-2.5">
                <span
                  key={roleIndex}
                  className="font-serif italic text-[var(--theme-text)] font-medium animate-fade-in-up"
                >
                  {ROTATING_ROLES[roleIndex]}
                </span>
                <span className="text-sm sm:text-lg font-sans font-light text-[var(--theme-text-muted)]">
                  based in {PROFILE_DATA.location}.
                </span>
              </h2>
            </div>

            {/* Bio Summary */}
            <p
              className={`text-[var(--theme-text-secondary)] text-sm sm:text-base leading-relaxed max-w-xl transition-all duration-700 ease-out ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.32s' }}
            >
              {PROFILE_DATA.bio}
            </p>

            {/* Core Tech Pills */}
            <div
              className={`flex flex-wrap items-center gap-2 transition-all duration-700 ease-out ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              {FEATURED_TECH.map((tech) => (
                <span
                  key={tech}
                  onMouseEnter={() => onCursorEnter?.(tech, 'hover')}
                  onMouseLeave={onCursorLeave}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--theme-surface-2)] border border-[var(--theme-border-strong)] text-[var(--theme-text-secondary)] hover:border-[#60a5fa] hover:text-[var(--theme-text)] transition-all cursor-default theme-transition"
                >
                  #{tech}
                </span>
              ))}
            </div>

            {/* Editorial Pill Action Buttons */}
            <div
              className={`flex flex-wrap items-center gap-3 pt-2 transition-all duration-700 ease-out ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.48s' }}
            >
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                onMouseEnter={() => onCursorEnter?.('WORKS', 'hover')}
                onMouseLeave={onCursorLeave}
                className="px-5 py-2.5 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[#60a5fa] hover:text-black font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-lg transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] cursor-pointer"
              >
                <span>See Works</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('skills')}
                onMouseEnter={() => onCursorEnter?.('SKILLS', 'hover')}
                onMouseLeave={onCursorLeave}
                className="px-5 py-2.5 rounded-full bg-[var(--theme-surface)] text-[var(--theme-text)] border border-[var(--theme-border-strong)] hover:border-[#60a5fa] font-medium text-xs sm:text-sm transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] cursor-pointer theme-transition"
              >
                Explore Skills
              </button>

              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  onMouseEnter={() => onCursorEnter?.('RESUME', 'hover')}
                  onMouseLeave={onCursorLeave}
                  className="px-5 py-2.5 rounded-full bg-transparent text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] border border-[var(--theme-border-strong)] hover:bg-white/5 font-medium text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#60a5fa]" />
                  <span>Resume</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                onMouseEnter={() => onCursorEnter?.('SAY HI', 'hover')}
                onMouseLeave={onCursorLeave}
                className="px-5 py-2.5 rounded-full bg-transparent text-[var(--theme-text-secondary)] hover:text-[#60a5fa] border border-[var(--theme-border)] hover:border-[#60a5fa]/50 font-medium text-xs sm:text-sm transition-all cursor-pointer"
              >
                Say Hi ↗
              </button>
            </div>

            {/* Social & Quick Jump Links */}
            <div
              className={`flex flex-wrap items-center gap-5 pt-1 text-xs font-mono text-[var(--theme-text-muted)] transition-all duration-700 ease-out ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.56s' }}
            >
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--theme-text)] transition-colors inline-flex items-center gap-1"
              >
                <span>GitHub</span>
                <span>↗</span>
              </a>
              <a
                href={PROFILE_DATA.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--theme-text)] transition-colors inline-flex items-center gap-1"
              >
                <span>Telegram</span>
                <span>↗</span>
              </a>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="hover:text-[var(--theme-text)] transition-colors inline-flex items-center gap-1"
              >
                <span>Email</span>
                <span>↗</span>
              </a>
              {onOpenCommandPalette && (
                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  className="hover:text-[#60a5fa] transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>⌘K Quick Jump</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Interactive 3D-Flip Physics Lanyard Badge */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <LanyardCard onCursorEnter={onCursorEnter} onCursorLeave={onCursorLeave} />
          </div>
        </div>
      </div>

      {/* Scroll Down Hint */}
      <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-[var(--theme-text-muted)] opacity-60 hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-label="Scroll to About section"
          className="flex flex-col items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] rounded-lg p-1 cursor-pointer"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">SCROLL</span>
          <ArrowDown className="w-4 h-4 animate-bounce motion-reduce:animate-none" />
        </button>
      </div>
    </section>
  );
};
