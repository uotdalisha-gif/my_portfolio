import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  activeSection: string;
  isMobileMenuOpen: boolean;
  onNavigate: (id: string) => void;
  onToggleMobileMenu: () => void;
  onCursorEnter?: (text: string, variant?: 'hover') => void;
  onCursorLeave?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isMobileMenuOpen,
  onNavigate,
  onToggleMobileMenu,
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
    <header className="fixed top-3.5 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none transition-all duration-300">
      <div className="relative pointer-events-auto w-full max-w-6xl">
        {/* Sticky Nav */}
        <nav
          aria-label="Main Navigation"
          className={`flex items-center justify-between px-4 sm:px-6 py-2 rounded-2xl border border-[var(--theme-border-strong)] theme-transition ${
            isScrolled
              ? 'bg-[var(--theme-nav-scrolled)] backdrop-blur-md shadow-[var(--theme-nav-shadow)]'
              : 'bg-[var(--theme-nav-top)] backdrop-blur-sm shadow-[0_8px_24px_rgba(0,0,0,0.2)]'
          }`}
        >
          {/* Brand Logo */}
          <button
            onClick={() => onNavigate('home')}
            onMouseEnter={() => onCursorEnter?.('DALISHA', 'hover')}
            onMouseLeave={onCursorLeave}
            className="flex items-center gap-2.5 shrink-0 mr-3 lg:mr-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] rounded-xl cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-white text-black font-serif italic text-base font-bold flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform select-none">
              D
            </div>
            <span className="text-xs sm:text-sm font-display font-bold tracking-widest uppercase text-[var(--theme-text)] group-hover:text-[#60a5fa] transition-colors">
              DALISHA
            </span>
          </button>

          {/* Desktop Nav Links - Clean, balanced font scale & proper breathing room */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5 text-[11px] lg:text-[12px] font-semibold tracking-wider uppercase">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                onMouseEnter={() => onCursorEnter?.(item.label, 'hover')}
                onMouseLeave={onCursorLeave}
                className={`nav-link-underline transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#60a5fa] py-1 px-1 whitespace-nowrap cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[var(--theme-text)] font-bold active'
                    : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 ml-3 lg:ml-6">
            {/* Theme Toggle Button: spacious, comfortable, easy to click */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onMouseEnter={() => onCursorEnter?.(theme === 'dark' ? 'LIGHT' : 'DARK', 'hover')}
              onMouseLeave={onCursorLeave}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] cursor-pointer shadow-sm"
            >
              <div
                key={theme}
                className="transition-all duration-300 ease-out transform animate-[rotateTheme_0.35s_cubic-bezier(0.34,1.56,0.64,1)] flex items-center justify-center"
              >
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 stroke-[2] text-slate-300 hover:text-[#60a5fa] transition-colors" />
                ) : (
                  <Sun className="w-5 h-5 stroke-[2] text-amber-400 hover:text-amber-500 transition-colors" />
                )}
              </div>
            </button>

            {/* Pill CTA: Hire Me */}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              onMouseEnter={() => onCursorEnter?.('HIRE', 'hover')}
              onMouseLeave={onCursorLeave}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-transparent hover:bg-white/5 border border-[var(--theme-border-strong)] hover:border-[#60a5fa] hover:text-[#60a5fa] text-[var(--theme-text)] text-xs font-bold tracking-wider uppercase transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] cursor-pointer shrink-0 theme-transition"
            >
              Hire Me
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={onToggleMobileMenu}
              className="md:hidden p-2 text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 p-3 bg-[var(--theme-nav-scrolled)] backdrop-blur-xl border border-[var(--theme-border-strong)] rounded-2xl shadow-2xl flex flex-col gap-1 text-xs font-bold tracking-wider uppercase z-50 animate-fadeIn theme-transition">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-2.5 text-left rounded-xl transition-all ${
                  activeSection === item.id
                    ? 'bg-white/10 text-[#60a5fa]'
                    : 'text-[var(--theme-text-muted)] hover:bg-white/5 hover:text-[var(--theme-text)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
