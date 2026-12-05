import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ResumeDialog } from './components/layout/ResumeDialog';
import { ProjectDetailView } from './components/projects/ProjectDetailView';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { Button } from './components/ui/button';
import { PROJECTS } from './data/portfolio';
import {
  getProjectBySlug,
  parseProjectSlugFromPath,
  resolveActiveNavSection,
  type SectionVisibilitySnapshot,
} from './lib/portfolio';

const DEFAULT_TITLE = 'Sahil Bhavsar — Junior Software Engineer (.NET & Full Stack)';
const OBSERVED_SECTIONS = ['home', 'about', 'experience', 'projects', 'skills', 'contact'] as const;

export default function App() {
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(() =>
    typeof window !== 'undefined'
      ? parseProjectSlugFromPath(window.location.pathname)
      : null
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeOpen, setResumeOpen] = useState(false);

  const activeSectionRef = useRef<string>('home');
  const scrollLockUntilRef = useRef<number>(0);
  const topSentinelRef = useRef<HTMLDivElement | null>(null);
  const bottomSentinelRef = useRef<HTMLDivElement | null>(null);
  const isAtTopRef = useRef<boolean>(true);
  const isAtBottomRef = useRef<boolean>(false);
  const sectionSnapshotsRef = useRef<Map<string, SectionVisibilitySnapshot>>(new Map());

  const activeProject = activeProjectSlug
    ? getProjectBySlug(PROJECTS, activeProjectSlug)
    : undefined;

  useEffect(() => {
    const handlePopState = () => {
      setActiveProjectSlug(parseProjectSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title} — Sahil Bhavsar`;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [activeProject]);

  useEffect(() => {
    if (activeProjectSlug !== null) {
      activeSectionRef.current = 'projects';
      setActiveSection('projects');
      return;
    }

    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) {
      return;
    }

    sectionSnapshotsRef.current.clear();

    const syncActiveSection = () => {
      if (Date.now() < scrollLockUntilRef.current) {
        return;
      }

      const nextActive = resolveActiveNavSection(
        Array.from(sectionSnapshotsRef.current.values()),
        activeSectionRef.current,
        {
          isAtTop: isAtTopRef.current,
          isAtBottom: isAtBottomRef.current,
          headerOffset: 96,
        }
      );

      if (nextActive !== activeSectionRef.current) {
        activeSectionRef.current = nextActive;
        setActiveSection(nextActive);
      }
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (!id) continue;
          sectionSnapshotsRef.current.set(id, {
            id,
            isIntersecting: entry.isIntersecting,
            intersectionRatio: entry.intersectionRatio,
            top: entry.boundingClientRect.top,
          });
        }
        syncActiveSection();
      },
      {
        rootMargin: '-64px 0px -30% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    const boundaryObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === topSentinelRef.current) {
            isAtTopRef.current = entry.isIntersecting;
          } else if (entry.target === bottomSentinelRef.current) {
            isAtBottomRef.current = entry.isIntersecting;
          }
        }
        syncActiveSection();
      },
      { threshold: 0 }
    );

    elements.forEach((el) => sectionObserver.observe(el));
    if (topSentinelRef.current) boundaryObserver.observe(topSentinelRef.current);
    if (bottomSentinelRef.current) boundaryObserver.observe(bottomSentinelRef.current);

    return () => {
      sectionObserver.disconnect();
      boundaryObserver.disconnect();
    };
  }, [activeProjectSlug]);

  const scrollToSection = useCallback((sectionId: string) => {
    scrollLockUntilRef.current = Date.now() + 650;
    activeSectionRef.current = sectionId;
    setActiveSection(sectionId);

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (activeProjectSlug !== null) {
        window.history.pushState({}, '', sectionId === 'home' ? '/' : `/#${sectionId}`);
        setActiveProjectSlug(null);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToSection(sectionId);
          });
        });
      } else {
        scrollToSection(sectionId);
      }
    },
    [activeProjectSlug, scrollToSection]
  );

  const handleSelectProject = useCallback((slug: string) => {
    window.history.pushState({}, '', `/projects/${slug}`);
    setActiveProjectSlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToProjects = useCallback(() => {
    handleNavigateSection('projects');
  }, [handleNavigateSection]);

  const handleBackToTop = useCallback(() => {
    scrollToSection('home');
  }, [scrollToSection]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#171717]">
        <Navbar
          activeSection={activeSection}
          onNavigateSection={handleNavigateSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="flex-1">
          {activeProjectSlug === null ? (
            <motion.div
              key="portfolio-home"
              initial={{ opacity: 0.96 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div ref={topSentinelRef} aria-hidden="true" className="h-px w-full" />
              <HeroSection
                onExploreProjects={() => handleNavigateSection('projects')}
                onGetInTouch={() => handleNavigateSection('contact')}
              />
              <AboutSection />
              <ExperienceSection />
              <ProjectsSection onSelectProject={handleSelectProject} />
              <SkillsSection />
              <EducationSection />
              <ContactSection />
              <div ref={bottomSentinelRef} aria-hidden="true" className="h-px w-full" />
            </motion.div>
          ) : activeProject ? (
            <motion.div
              key={activeProject.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectDetailView
                project={activeProject}
                onBackToProjects={handleBackToProjects}
                onSelectProject={handleSelectProject}
              />
            </motion.div>
          ) : (
            <section className="mx-auto max-w-[1160px] px-5 py-24 sm:px-8 text-center space-y-4">
              <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
                Project not found
              </h1>
              <p className="text-sm text-[#737373]">
                The requested project page does not exist.
              </p>
              <div>
                <Button onClick={handleBackToProjects}>Back to Projects</Button>
              </div>
            </section>
          )}
        </main>

        <Footer onBackToTop={handleBackToTop} />

        <ResumeDialog open={resumeOpen} onOpenChange={setResumeOpen} />
      </div>
    </MotionConfig>
  );
}
