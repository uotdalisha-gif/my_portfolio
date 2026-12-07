import React from 'react';
import { PROFILE_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 py-8 sm:py-10 bg-[var(--theme-bg-footer)] border-t border-[var(--theme-border)] text-xs font-mono text-[var(--theme-text-muted)] theme-transition">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[var(--theme-text)] font-display">dalisha.dev</span>
          <span>— Built with React, TypeScript &amp; Tailwind CSS</span>
        </div>
        <div>
          <span>© {currentYear} {PROFILE_DATA.name}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};
