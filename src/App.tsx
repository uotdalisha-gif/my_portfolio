import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CustomCursor } from './components/CustomCursor';
import { SpaceBackground } from './components/SpaceBackground';
import { GrainOverlay } from './components/GrainOverlay';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useMousePosition } from './hooks/useMousePosition';
import { ProjectItem } from './types/portfolio';
import { PROJECTS_DATA } from './data/portfolioData';

const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));
const Timeline = lazy(() => import('./components/Timeline').then((m) => ({ default: m.Timeline })));
const SkillsSection = lazy(() => import('./components/SkillsSection').then((m) => ({ default: m.SkillsSection })));
const PortfolioSection = lazy(() => import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection })));
const LanguagesSection = lazy(() => import('./components/LanguagesSection').then((m) => ({ default: m.LanguagesSection })));
const GallerySection = lazy(() => import('./components/GallerySection').then((m) => ({ default: m.GallerySection })));
const MarqueeRibbon = lazy(() => import('./components/MarqueeRibbon').then((m) => ({ default: m.MarqueeRibbon })));
const ContactSection = lazy(() => import('./components/ContactSection').then((m) => ({ default: m.ContactSection })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));
const ProjectModal = lazy(() => import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal })));
const ProjectDetailPage = lazy(() => import('./components/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })));
const CommandPalette = lazy(() => import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette })));
const ResumeModal = lazy(() => import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal })));

const SectionFallback = () => (
  <div className="py-24 px-6 max-w-6xl mx-auto" aria-hidden="true">
    <div className="h-40 rounded-3xl bg-white/[0.02] border border-white/[0.05] animate-pulse" />
  </div>
);

export default function App() {
  const { activeSection, isMobileMenuOpen, scrollToSection, toggleMobileMenu } = useSmoothScroll('home');
  const { setCursorState, resetCursorState } = useMousePosition();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [dedicatedProject, setDedicatedProject] = useState<ProjectItem | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync with URL Hash for shareable deep links (e.g. #/project/ad-dfs-infra)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/project/')) {
        const slug = hash.replace('#/project/', '');
        const match = PROJECTS_DATA.find((p) => p.id === slug);
        if (match) setDedicatedProject(match);
      } else {
        setDedicatedProject(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const wasOnDedicatedProject = useRef(false);

  useEffect(() => {
    if (wasOnDedicatedProject.current && !dedicatedProject) {
      // Allow React to re-mount <main> with #portfolio before scrolling
      requestAnimationFrame(() => {
        setTimeout(() => {
          scrollToSection('portfolio');
        }, 100);
      });
    }
    wasOnDedicatedProject.current = !!dedicatedProject;
  }, [dedicatedProject, scrollToSection]);

  const openDedicatedProject = (project: ProjectItem) => {
    window.location.hash = `#/project/${project.id}`;
    setDedicatedProject(project);
  };

  const closeDedicatedProject = () => {
    if (window.location.hash.startsWith('#/project/')) {
      window.history.pushState(null, '', window.location.pathname + '#portfolio');
    }
    setDedicatedProject(null);
  };

  const handleNavNavigate = (sectionId: string) => {
    if (dedicatedProject) {
      window.history.pushState(null, '', window.location.pathname + `#${sectionId}`);
      setDedicatedProject(null);
      setTimeout(() => {
        scrollToSection(sectionId);
      }, 50);
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen text-[var(--theme-text)] font-sans selection:bg-[#60a5fa] selection:text-black antialiased overflow-x-hidden relative theme-transition">
      {/* Fixed Starfield Background */}
      <SpaceBackground />

      {/* Grain / Noise Texture Overlay */}
      <GrainOverlay />

      <CustomCursor />

      {/* Main Portfolio Content */}
      <div>
        <Navbar
          activeSection={activeSection}
          isMobileMenuOpen={isMobileMenuOpen}
          onNavigate={handleNavNavigate}
          onToggleMobileMenu={toggleMobileMenu}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
          onCursorEnter={(text, variant) => setCursorState(text, variant)}
          onCursorLeave={resetCursorState}
        />

        {dedicatedProject ? (
          <Suspense fallback={<SectionFallback />}>
            <ProjectDetailPage
              project={dedicatedProject}
              onBack={closeDedicatedProject}
              onSelectProject={openDedicatedProject}
              onCursorEnter={(text, variant) => setCursorState(text, variant)}
              onCursorLeave={resetCursorState}
            />
          </Suspense>
        ) : (
          <main className="relative z-10 ambient-grid">
            <Hero
              onNavigate={scrollToSection}
              onOpenResume={() => setIsResumeOpen(true)}
              onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
              onCursorEnter={(text, variant) => setCursorState(text, variant)}
              onCursorLeave={resetCursorState}
            />
            <Suspense fallback={<SectionFallback />}>
              <About
                onNavigate={scrollToSection}
                onOpenResume={() => setIsResumeOpen(true)}
                onCursorEnter={(text, variant) => setCursorState(text, variant)}
                onCursorLeave={resetCursorState}
              />
              <Timeline />
              <SkillsSection
                onCursorEnter={(text, variant) => setCursorState(text, variant)}
                onCursorLeave={resetCursorState}
              />
              <PortfolioSection
                onSelectProject={(project) => setSelectedProject(project)}
                onCursorEnter={(text, variant) => setCursorState(text, variant)}
                onCursorLeave={resetCursorState}
              />
              <LanguagesSection
                onCursorEnter={(text, variant) => setCursorState(text, variant)}
                onCursorLeave={resetCursorState}
              />
              <GallerySection
                onCursorEnter={(text, variant) => setCursorState(text, variant)}
                onCursorLeave={resetCursorState}
              />
              <MarqueeRibbon />
              <ContactSection
                onCursorEnter={(text, variant) => setCursorState(text, variant)}
                onCursorLeave={resetCursorState}
              />
            </Suspense>

            {/* Ambient glow near bottom */}
            <div className="absolute bottom-0 left-0 w-full h-[600px] pointer-events-none overflow-hidden" aria-hidden="true">
              <div
                className="absolute bottom-[-200px] left-1/3 rounded-full bg-[#818cf8] blur-[200px] animate-blob-delayed"
                style={{ width: '50vw', height: '50vh', opacity: 0.04 }}
              />
            </div>
          </main>
        )}

        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        {selectedProject && (
          <Suspense fallback={null}>
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onViewFullPage={openDedicatedProject}
              onCursorEnter={(text, variant) => setCursorState(text, variant)}
              onCursorLeave={resetCursorState}
            />
          </Suspense>
        )}

        {isCommandPaletteOpen && (
          <Suspense fallback={null}>
            <CommandPalette
              isOpen={isCommandPaletteOpen}
              onClose={() => setIsCommandPaletteOpen(false)}
              onNavigate={handleNavNavigate}
              onOpenProject={(project) => setSelectedProject(project)}
            />
          </Suspense>
        )}

        {isResumeOpen && (
          <Suspense fallback={null}>
            <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
          </Suspense>
        )}

        {/* Back-to-top button */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          aria-label="Back to top"
          title="Back to top"
          className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 p-3 rounded-full bg-[var(--theme-surface)]/90 backdrop-blur-md border border-[var(--theme-border-strong)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-text)] hover:border-[#60a5fa]/60 shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] cursor-pointer theme-transition ${
            showBackToTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
