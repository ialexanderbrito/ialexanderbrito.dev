'use client';

import * as React from 'react';

import { useLanguage } from '@/context/language-context';
import { scrollToTop } from '@/lib/scroll';
import { ArrowUp01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { AnimatePresence, motion } from 'framer-motion';

export function ScrollToTopButton() {
  const [show, setShow] = React.useState(false);
  const { locale } = useLanguage();

  React.useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShow(window.scrollY > 320);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const label = locale === 'en' ? 'Scroll to top' : 'Voltar ao topo';

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={label}
          title={label}
          initial={{ opacity: 0, scale: 0.92, y: 8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
          }}
          exit={{
            opacity: 0,
            scale: 0.92,
            y: 8,
            transition: { duration: 0.12, ease: [0.23, 1, 0.32, 1] },
          }}
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-background/80 hover:bg-background backdrop-blur-md border border-border/50 hover:border-border/80 shadow-md text-muted-foreground hover:text-foreground transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 active:scale-[0.95] cursor-pointer select-none touch-manipulation focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
        >
          <HugeiconsIcon icon={ArrowUp01Icon} size={18} strokeWidth={1.5} />
          <span className="sr-only">{label}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
