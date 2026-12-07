import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  activeSection: string;
  isMobileMenuOpen: boolean;
  onNavigate: (id: string) => void;
  onToggleMobileMenu: () => void;
  onOpenCommandPalette?: () => void;
  onOpenResume?: () => void;
  onCursorEnter?: (text: string, variant?: 'hover') => void;
  onCursorLeave?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isMobileMenuOpen,
  onNavigate,
  onToggleMobileMenu,
  onOpenCommandPalette,
  onOpenResume,
  onCursorEnter,
  onCursorLeave
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-0 right-0 z-40 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-300">
      <div className="relative pointer-events-auto max-w-full">
        {/* Floating Pill Navbar */}
        <nav
          aria-label="Main Navigation"
          className={`flex items-center justify-between gap-1.5 sm:gap-2 p-1.5 rounded-full border border-[var(--theme-border-strong)] backdrop-blur-xl theme-transition ${
            isScrolled
              ? 'bg-[var(--theme-nav-scrolled)] shadow-[var(--theme-nav-shadow)]'
              : 'bg-[var(--theme-nav-top)] shadow-[0_8px_24px_rgba(0,0,0,0.2)]'
          }`}
        >
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Go to top of page"
            onMouseEnter={() => onCursorEnter?.('DALISHA', 'hover')}
            onMouseLeave={onCursorLeave}
            className="flex items-center gap-2 pl-1 pr-2 sm:pr-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] rounded-full cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] font-serif italic text-base font-bold flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform select-none">
              D
            </div>
            <span className="text-xs sm:text-sm font-display font-bold tracking-widest uppercase text-[var(--theme-text)] group-hover:text-[#60a5fa] transition-colors">
              DALISHA
            </span>
          </button>

          {/* Desktop Pill Links */}
          <div className="hidden lg:flex items-center gap-0.5 text-xs font-medium">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                onMouseEnter={() => onCursorEnter?.(item.label, 'hover')}
                onMouseLeave={onCursorLeave}
                className={`px-3 py-1.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] whitespace-nowrap cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] font-semibold shadow-sm'
                    : 'text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}

            {onOpenResume && (
              <button
                type="button"
                onClick={onOpenResume}
                onMouseEnter={() => onCursorEnter?.('RESUME', 'hover')}
                onMouseLeave={onCursorLeave}
                className="px-3 py-1.5 rounded-full text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] whitespace-nowrap cursor-pointer"
              >
                Resume
              </button>
            )}
          </div>

          <div className="hidden lg:block h-4 w-px bg-[var(--theme-border-strong)] mx-1 shrink-0" />

          {/* Right Action Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open quick navigation (Ctrl+K or Cmd+K)"
                title="Quick jump (Ctrl+K / Cmd+K)"
                className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-[var(--theme-border-strong)] text-xs font-mono font-semibold text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] cursor-pointer"
              >
                ⌘K
              </button>
            )}

            {/* Theme Toggle Pill */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onMouseEnter={() => onCursorEnter?.(theme === 'dark' ? 'LIGHT' : 'DARK', 'hover')}
              onMouseLeave={onCursorLeave}
              className="px-2.5 sm:px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-[var(--theme-border-strong)] hover:border-[#60a5fa]/60 flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-wider uppercase text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#60a5fa]" />
                  <span className="hidden sm:inline">DARK</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span className="hidden sm:inline">LIGHT</span>
                </>
              )}
            </button>

            {/* Primary Pill CTA: Say Hi ↗ */}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              onMouseEnter={() => onCursorEnter?.('SAY HI', 'hover')}
              onMouseLeave={onCursorLeave}
              className="px-3.5 sm:px-4 py-1.5 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[#60a5fa] hover:text-black text-xs font-semibold inline-flex items-center gap-1 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] cursor-pointer shrink-0"
            >
              <span>Say Hi</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] rounded-full cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-14 left-0 right-0 p-3 bg-[var(--theme-nav-scrolled)] backdrop-blur-xl border border-[var(--theme-border-strong)] rounded-2xl shadow-2xl flex flex-col gap-1 text-sm font-medium z-50 animate-fadeIn theme-transition">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`px-3.5 py-2.5 text-left rounded-xl transition-all cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] font-semibold'
                    : 'text-[var(--theme-text-secondary)] hover:bg-white/5 hover:text-[var(--theme-text)]'
                }`}
              >
                {item.label}
              </button>
            ))}
            {onOpenResume && (
              <button
                type="button"
                onClick={() => {
                  onToggleMobileMenu();
                  onOpenResume();
                }}
                className="px-3.5 py-2.5 text-left rounded-xl text-[var(--theme-text-secondary)] hover:bg-white/5 hover:text-[var(--theme-text)] transition-all cursor-pointer"
              >
                Resume / CV
              </button>
            )}
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={() => {
                  onToggleMobileMenu();
                  onOpenCommandPalette();
                }}
                className="mt-1 pt-2.5 border-t border-[var(--theme-border)] px-3.5 py-2.5 text-left rounded-xl text-xs font-mono text-[#60a5fa] hover:bg-white/5 transition-all cursor-pointer"
              >
                ⌘ Quick Jump Search
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
