import React, { useEffect, useRef } from 'react';
import { X, Printer, Mail, MapPin, Globe, Github } from 'lucide-react';
import {
  PROFILE_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PROJECTS_DATA,
  CERTIFICATIONS_DATA,
  SKILLS_DATA,
  LANGUAGES_DATA
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => closeBtnRef.current?.focus({ preventScroll: true }));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Printable Resume"
      className="fixed inset-0 z-[10001] flex items-center justify-center p-3 sm:p-6 bg-black/80"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-3xl bg-[var(--theme-surface)] border border-[var(--theme-border-strong)] shadow-2xl theme-transition"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (Hidden when printing) */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-8 py-4 bg-[var(--theme-surface)] border-b border-[var(--theme-border)] print:hidden">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#60a5fa]">
            Printable Resume / CV
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-[#60a5fa] hover:bg-[#3b82f6] text-black text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-[var(--theme-border-strong)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div id="resume-printable-area" className="p-6 sm:p-10 space-y-8 text-[var(--theme-text)]">
          {/* Header */}
          <header className="border-b border-[var(--theme-border)] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black font-display tracking-tight">
                {PROFILE_DATA.name}
              </h2>
              <p className="text-sm font-mono text-[#60a5fa] font-semibold mt-1">
                {PROFILE_DATA.headline} · {PROFILE_DATA.university}
              </p>
            </div>
            <div className="text-xs font-mono text-[var(--theme-text-muted)] space-y-1 sm:text-right">
              <div className="flex items-center sm:justify-end gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#60a5fa]" />
                <span>{PROFILE_DATA.location}</span>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#60a5fa]" />
                <span>{PROFILE_DATA.email}</span>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <Github className="w-3.5 h-3.5 text-[#60a5fa]" />
                <span>github.com/uotdalisha-gif</span>
              </div>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#60a5fa]">
              Summary
            </h3>
            <p className="text-sm leading-relaxed text-[var(--theme-text-secondary)]">
              {PROFILE_DATA.bio} {PROFILE_DATA.secondaryBio}
            </p>
          </section>

          {/* Experience & Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#60a5fa]">
                Experience &amp; Labs
              </h3>
              <div className="space-y-4">
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-bold text-sm">{exp.role}</h4>
                      <span className="text-[11px] font-mono text-[var(--theme-text-muted)] shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[#60a5fa]">{exp.organization}</p>
                    <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#60a5fa]">
                Education &amp; Credentials
              </h3>
              <div className="space-y-3">
                {EDUCATION_DATA.map((edu) => (
                  <div key={edu.id} className="space-y-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-bold text-sm">{edu.degree}</h4>
                      <span className="text-[11px] font-mono text-[var(--theme-text-muted)] shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--theme-text-muted)]">{edu.institution}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[var(--theme-border)] space-y-1.5">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <p key={cert.id} className="text-xs text-[var(--theme-text-secondary)]">
                    <span className="font-mono text-[#60a5fa] mr-1.5">[{cert.year}]</span>
                    {cert.title}
                  </p>
                ))}
              </div>
            </section>
          </div>

          {/* Featured Project */}
          <section className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#60a5fa]">
              Featured Production Project
            </h3>
            {PROJECTS_DATA.map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-2xl border border-[var(--theme-border)] space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-sm">{proj.title}</h4>
                  {proj.demoUrl && (
                    <span className="text-[11px] font-mono text-[#60a5fa] inline-flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      {proj.demoUrl}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[var(--theme-text-secondary)]">{proj.description}</p>
                <p className="text-[11px] font-mono text-[var(--theme-text-muted)]">
                  Outcome: {proj.metrics}
                </p>
              </div>
            ))}
          </section>

          {/* Skills & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[var(--theme-border)]">
            <section className="space-y-2">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#60a5fa]">
                Technical Skills
              </h3>
              <p className="text-xs font-mono text-[var(--theme-text-secondary)] leading-relaxed">
                {SKILLS_DATA.map((s) => s.name).join(' · ')}
              </p>
            </section>
            <section className="space-y-2">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#60a5fa]">
                Languages
              </h3>
              <p className="text-xs font-mono text-[var(--theme-text-secondary)]">
                {LANGUAGES_DATA.map((l) => `${l.language} (${l.level})`).join(' · ')}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
