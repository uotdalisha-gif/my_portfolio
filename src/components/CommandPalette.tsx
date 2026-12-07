import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowRight, Moon, Sun, ExternalLink, Mail, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA, PROJECTS_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { ProjectItem } from '../types/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenProject: (project: ProjectItem) => void;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: 'Navigation' | 'Projects' | 'Actions';
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenProject
}) => {
  const [query, setQuery] = useState('');
  const [keyboardIndex, setKeyboardIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);
  const { theme, toggleTheme } = useTheme();

  const runAction = (fn: () => void, skipFocusRestore = true) => {
    skipFocusRestoreRef.current = skipFocusRestore;
    document.body.style.overflow = '';
    onClose();
    requestAnimationFrame(() => {
      fn();
    });
  };

  const items = useMemo<CommandItem[]>(() => {
    const extraSections = [
      { id: 'timeline', label: 'Timeline' },
      { id: 'languages', label: 'Languages' },
      { id: 'gallery', label: 'Gallery' }
    ];

    const navCommands: CommandItem[] = [
      ...NAV_ITEMS,
      ...extraSections
    ].map((item) => ({
      id: `nav-${item.id}`,
      label: `Go to ${item.label}`,
      hint: `#${item.id}`,
      group: 'Navigation',
      action: () => runAction(() => onNavigate(item.id), true)
    }));

    const projectCommands: CommandItem[] = PROJECTS_DATA.map((project) => ({
      id: `project-${project.id}`,
      label: `Open ${project.title} Demo`,
      hint: project.category,
      group: 'Projects',
      action: () => runAction(() => onOpenProject(project), true)
    }));

    const actionCommands: CommandItem[] = [
      {
        id: 'action-theme',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        group: 'Actions',
        action: () => runAction(() => toggleTheme(), false)
      },
      {
        id: 'action-email',
        label: `Email ${PROFILE_DATA.email}`,
        hint: 'Contact',
        group: 'Actions',
        action: () =>
          runAction(() => {
            window.location.href = `mailto:${PROFILE_DATA.email}`;
          }, false)
      }
    ];

    return [...navCommands, ...projectCommands, ...actionCommands];
  }, [onNavigate, onOpenProject, theme, toggleTheme]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setKeyboardIndex(-1);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    skipFocusRestoreRef.current = false;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    setQuery('');
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));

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
      if (!skipFocusRestoreRef.current) {
        previousFocusRef.current?.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setKeyboardIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setKeyboardIndex((prev) => (prev <= 0 ? filteredItems.length - 1 : prev - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const targetIndex = keyboardIndex >= 0 ? keyboardIndex : 0;
      filteredItems[targetIndex]?.action();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      className="fixed inset-0 z-[10001] flex items-start justify-center pt-[14vh] px-4 bg-black/75"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border-strong)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--theme-border)]">
          <Search className="w-4 h-4 text-[#60a5fa] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to section, project, or action..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] focus:outline-none font-sans"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
          {filteredItems.length === 0 ? (
            <p className="py-8 text-center text-xs font-mono text-[var(--theme-text-muted)]">
              No matching sections or commands.
            </p>
          ) : (
            filteredItems.map((item, idx) => {
              const isKeyboardSelected = idx === keyboardIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm cursor-pointer transition-colors duration-75 ${
                    isKeyboardSelected
                      ? 'bg-[#60a5fa]/15 text-[#60a5fa]'
                      : 'text-[var(--theme-text)] hover:bg-[#60a5fa]/15 hover:text-[#60a5fa]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    {item.id === 'action-theme' ? (
                      theme === 'dark' ? (
                        <Sun className="w-4 h-4 shrink-0" />
                      ) : (
                        <Moon className="w-4 h-4 shrink-0" />
                      )
                    ) : item.id === 'action-email' ? (
                      <Mail className="w-4 h-4 shrink-0" />
                    ) : item.group === 'Projects' ? (
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    ) : (
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-70" />
                    )}
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[11px] font-mono text-[var(--theme-text-muted)]">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--theme-border)] flex items-center justify-between text-[11px] font-mono text-[var(--theme-text-muted)]">
          <span>↑↓ navigate · Enter select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
};
