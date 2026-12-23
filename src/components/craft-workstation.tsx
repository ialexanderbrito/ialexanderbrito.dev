'use client';

import * as React from 'react';

import { CraftAboutView } from '@/components/craft-about-view';
import { CraftHomeView } from '@/components/craft-home-view';
import { CraftProjectsList } from '@/components/craft-projects-list';
import { About } from '@/interfaces/about';
import { Experience } from '@/interfaces/experience';
import { Project } from '@/interfaces/project';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';

export type WorkstationTab = 'home' | 'projects' | 'about';

interface CraftWorkstationProps {
  initialTab?: WorkstationTab;
  projects: Project[];
  about?: About;
  experiences: Experience[];
}

export function CraftWorkstation({
  initialTab = 'home',
  projects,
  about,
  experiences,
}: CraftWorkstationProps) {
  const [activeTab, setActiveTab] = React.useState<WorkstationTab>(initialTab);
  const [instantTransition, setInstantTransition] = React.useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const pathnameRef = React.useRef(pathname);

  React.useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  // Synchronize route if accessed via /about, /projects, /craft, or /
  React.useEffect(() => {
    if (pathname === '/about') {
      setActiveTab('about');
    } else if (pathname === '/projects' || pathname === '/craft') {
      setActiveTab('projects');
    } else if (pathname === '/') {
      setActiveTab('home');
    }
  }, [pathname]);

  // Handle Tab Switch & update URL without full reload
  const handleSelectTab = React.useCallback(
    (tab: WorkstationTab, { fromKeyboard = false } = {}) => {
      setInstantTransition(fromKeyboard);
      setActiveTab(tab);
      const targetPath =
        tab === 'projects' ? '/projects' : tab === 'about' ? '/about' : '/';
      if (pathnameRef.current !== targetPath) {
        router.push(targetPath);
      }
    },
    [router],
  );

  // Keyboard Shortcuts (1 for home, 2 for about, 3 for projects)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;

      // Ignore if typing inside input, textarea, or contentEditable
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }

      if (e.key === '1') {
        e.preventDefault();
        handleSelectTab('home', { fromKeyboard: true });
      } else if (e.key === '2') {
        e.preventDefault();
        handleSelectTab('about', { fromKeyboard: true });
      } else if (e.key === '3') {
        e.preventDefault();
        handleSelectTab('projects', { fromKeyboard: true });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSelectTab]);

  const enterTransition = instantTransition
    ? { duration: 0 }
    : { duration: 0.18, ease: [0.23, 1, 0.32, 1] as const };

  const exitTransition = instantTransition
    ? { duration: 0 }
    : { duration: 0.11, ease: [0.23, 1, 0.32, 1] as const };

  return (
    <div className="flex-1 flex flex-col w-full">
      {/* Main Dynamic Viewport */}
      <main
        id="main-content"
        tabIndex={-1}
        className="max-w-5xl mx-auto px-4 sm:px-6 w-full flex-1 flex flex-col outline-hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === 'home' && (
            <motion.div
              key="home"
              className="flex-1 flex flex-col justify-center py-6 sm:py-10"
              initial={instantTransition ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: enterTransition }}
              exit={{ opacity: 0, y: -4, transition: exitTransition }}
            >
              <CraftHomeView onNavigateTab={(tab) => handleSelectTab(tab)} />
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              className="py-4 sm:py-8"
              initial={instantTransition ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: enterTransition }}
              exit={{ opacity: 0, y: -4, transition: exitTransition }}
            >
              <CraftProjectsList projects={projects} />
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              className="py-4 sm:py-8"
              initial={instantTransition ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: enterTransition }}
              exit={{ opacity: 0, y: -4, transition: exitTransition }}
            >
              <CraftAboutView about={about} experiences={experiences} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
