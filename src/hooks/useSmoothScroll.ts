import { useState, useCallback, useEffect } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

const SECTION_TO_NAV: Array<{ id: string; navId: string }> = [
  { id: 'home', navId: 'home' },
  { id: 'about', navId: 'about' },
  { id: 'timeline', navId: 'about' },
  { id: 'skills', navId: 'skills' },
  { id: 'portfolio', navId: 'portfolio' },
  { id: 'languages', navId: 'portfolio' },
  { id: 'gallery', navId: 'portfolio' },
  { id: 'contact', navId: 'contact' }
];

export function useSmoothScroll(initialSection = 'home') {
  const [activeSection, setActiveSection] = useState<string>(initialSection);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 40) {
        const lastId = NAV_ITEMS[NAV_ITEMS.length - 1]?.id;
        if (lastId) {
          setActiveSection((prev) => (prev === lastId ? prev : lastId));
          return;
        }
      }

      const offset = 160;
      let currentId = NAV_ITEMS[0]?.id || 'home';

      for (const section of SECTION_TO_NAV) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          currentId = section.navId;
        }
      }

      setActiveSection((prev) => (prev === currentId ? prev : currentId));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);

    const targetElement = document.getElementById(id);
    if (!targetElement) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      targetElement.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return {
    activeSection,
    isMobileMenuOpen,
    scrollToSection,
    toggleMobileMenu,
    closeMobileMenu
  };
}
