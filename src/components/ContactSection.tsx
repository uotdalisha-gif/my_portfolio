import React, { useRef, useState } from 'react';
import { Mail, Github, MessageSquare, Copy, Check, Ticket, RotateCcw, ArrowDown } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { PROFILE_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactSectionProps {
  onCursorEnter?: (text: string, variant?: 'hover') => void;
  onCursorLeave?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onCursorEnter,
  onCursorLeave
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.15 });
  const [copied, setCopied] = useState(false);
  const [isTorn, setIsTorn] = useState(false);
  const [stubOffset, setStubOffset] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const formContainerRef = useRef<HTMLDivElement>(null);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard is unavailable
      window.location.href = `mailto:${PROFILE_DATA.email}`;
    }
  };

  const focusContactForm = () => {
    const firstInput = formContainerRef.current?.querySelector<HTMLElement>('input, textarea');
    formContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    firstInput?.focus({ preventScroll: true });
  };

  const handleStubPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTorn) return;
    dragStartX.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if unsupported
    }
  };

  const handleStubPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || isTorn) return;
    const delta = Math.max(0, Math.min(120, e.clientX - dragStartX.current));
    setStubOffset(delta);
    if (delta >= 72) {
      setIsTorn(true);
      setStubOffset(0);
      dragStartX.current = null;
    }
  };

  const handleStubPointerUp = () => {
    if (!isTorn) {
      setStubOffset(0);
    }
    dragStartX.current = null;
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 sm:py-36 bg-[var(--theme-bg-alt)] border-t border-[var(--theme-border)] text-[var(--theme-text)] relative theme-transition"
    >
      <div className="container mx-auto px-6 max-w-6xl space-y-12">
        {/* Interactive Tearable Boarding-Pass Ticket CTA */}
        <div
          className={`rounded-3xl bg-[var(--theme-surface)] border border-[var(--theme-border)] shadow-[var(--theme-surface-shadow)] overflow-hidden reveal-base theme-transition ${
            isVisible ? 'reveal-active' : ''
          }`}
          style={{ transitionDelay: '0.1s' }}
        >
          <div className="flex flex-col md:flex-row items-stretch">
            {/* Main Ticket Body */}
            <div className="flex-1 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-[#60a5fa] font-bold uppercase tracking-wider">
                  <Ticket className="w-4 h-4" />
                  <span>BOARDING PASS · BBU-2026</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[var(--theme-text)]">
                  Ready to collaborate on software or infrastructure?
                </h3>
                <p className="text-xs font-mono text-[var(--theme-text-muted)]">
                  {isTorn
                    ? 'Ticket stub detached — jump straight to the message form below.'
                    : 'Drag & tear the stub to the right (or click Tear) to start a conversation.'}
                </p>
              </div>

              {isTorn && (
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={focusContactForm}
                    className="px-4 py-2 rounded-xl bg-[#60a5fa] hover:bg-[#3b82f6] text-black text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Open Message Form</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsTorn(false)}
                    className="px-3.5 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-[var(--theme-border-strong)] text-xs font-mono text-[var(--theme-text-secondary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Ticket</span>
                  </button>
                </div>
              )}
            </div>

            {/* Perforated Tearable Stub */}
            {!isTorn && (
              <div
                onPointerDown={handleStubPointerDown}
                onPointerMove={handleStubPointerMove}
                onPointerUp={handleStubPointerUp}
                onPointerCancel={handleStubPointerUp}
                style={{ transform: `translate3d(${stubOffset}px, 0, 0) rotate(${stubOffset * 0.08}deg)` }}
                className="md:w-56 p-5 border-t md:border-t-0 md:border-l border-dashed border-[var(--theme-border-strong)] bg-black/5 dark:bg-white/[0.02] flex flex-row md:flex-col items-center justify-between md:justify-center gap-3 select-none touch-none cursor-grab active:cursor-grabbing transition-transform duration-150"
              >
                <div className="text-left md:text-center">
                  <span className="text-[10px] font-mono text-[#60a5fa] uppercase font-bold block">
                    STUB · SLIDE →
                  </span>
                  <span className="text-xs font-mono text-[var(--theme-text-muted)]">
                    Direct Priority
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTorn(true)}
                  className="px-3 py-1.5 rounded-lg bg-[#60a5fa]/15 hover:bg-[#60a5fa] text-[#60a5fa] hover:text-black border border-[#60a5fa]/30 text-xs font-mono font-bold transition-colors cursor-pointer"
                >
                  Tear Stub →
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Details */}
          <div
            className={`lg:col-span-5 space-y-6 reveal-base ${
              isVisible ? 'reveal-active' : ''
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            <span className="text-sm font-mono uppercase tracking-widest text-[#60a5fa] font-bold">
              // GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight font-display text-[var(--theme-text)] leading-tight">
              Let's connect &amp; build resilient solutions.
            </h2>
            <p className="text-[var(--theme-text-secondary)] text-base sm:text-lg leading-relaxed font-normal">
              Whether you are looking for an IT specialist, a developer for modern full-stack web applications, or assistance with enterprise network infrastructure, feel free to reach out.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between gap-3 p-4 sm:p-5 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[#60a5fa]/40 transition-all group shadow-[var(--theme-surface-shadow)] theme-transition">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  onMouseEnter={() => onCursorEnter?.('MAIL', 'hover')}
                  onMouseLeave={onCursorLeave}
                  className="flex items-center gap-4 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] rounded-xl"
                >
                  <div className="p-3 rounded-xl bg-[#60a5fa]/10 text-[#60a5fa] group-hover:bg-[#60a5fa] group-hover:text-black transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-[var(--theme-text-muted)] uppercase tracking-wider block">Direct Email</span>
                    <span className="text-base sm:text-lg font-bold text-[var(--theme-text)] group-hover:text-[#60a5fa] transition-colors truncate block">{PROFILE_DATA.email}</span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-3 py-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#60a5fa]/15 border border-[var(--theme-border-strong)] text-xs font-mono font-semibold text-[var(--theme-text-secondary)] hover:text-[#60a5fa] inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => onCursorEnter?.('CODE', 'hover')}
                onMouseLeave={onCursorLeave}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[#60a5fa]/40 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] shadow-[var(--theme-surface-shadow)] theme-transition"
              >
                <div className="p-3 rounded-xl bg-white/5 text-[var(--theme-text-secondary)] group-hover:bg-[#60a5fa] group-hover:text-black transition-colors shrink-0">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[var(--theme-text-muted)] uppercase tracking-wider block">GitHub Profile</span>
                  <span className="text-base sm:text-lg font-bold text-[var(--theme-text)] group-hover:text-[#60a5fa] transition-colors">github.com/uotdalisha-gif</span>
                </div>
              </a>

              <a
                href={PROFILE_DATA.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => onCursorEnter?.('CHAT', 'hover')}
                onMouseLeave={onCursorLeave}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[#60a5fa]/40 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] shadow-[var(--theme-surface-shadow)] theme-transition"
              >
                <div className="p-3 rounded-xl bg-[#60a5fa]/10 text-[#60a5fa] group-hover:bg-[#60a5fa] group-hover:text-black transition-colors shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[var(--theme-text-muted)] uppercase tracking-wider block">Telegram Channel</span>
                  <span className="text-base sm:text-lg font-bold text-[var(--theme-text)] group-hover:text-[#60a5fa] transition-colors">t.me/satelr</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div
            ref={formContainerRef}
            className={`lg:col-span-7 bg-[var(--theme-surface)] border border-[var(--theme-border)] p-6 sm:p-10 rounded-3xl shadow-[var(--theme-surface-shadow)] reveal-base theme-transition ${
              isVisible ? 'reveal-active' : ''
            }`}
            style={{ transitionDelay: '0.4s' }}
          >
            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
};
