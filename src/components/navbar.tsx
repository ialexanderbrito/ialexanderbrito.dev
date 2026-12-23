'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useLanguage } from '@/context/language-context';
import { LanguageToggle } from './language-toggle';
import { ThemeToggle } from './theme-toggle';

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/projects', label: t.nav.projects },
  ];

  return (
    <header className="sticky top-0 z-50 w-full select-none pointer-events-none">
      {/* Subtle progressive top fade — prevents text collision without any hard divider line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background via-background/80 to-transparent backdrop-blur-[6px] [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
      />

      <div className="relative max-w-5xl mx-auto px-3 min-[360px]:px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-1.5 min-[380px]:grid min-[380px]:grid-cols-[1fr_auto_1fr]">
        {/* Left: Clean borderless monogram */}
        <div className="flex items-center justify-start min-w-0 shrink-0">
          <Link
            href="/"
            aria-label={t.nav.home}
            className="pointer-events-auto relative h-7 w-7 sm:h-8 sm:w-8 flex items-center justify-center rounded-md transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-80 active:scale-[0.95] cursor-pointer select-none shrink-0 touch-manipulation after:absolute after:-inset-1.5 after:content-[''] focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
          >
            <img
              src="/favicon.png"
              alt="Alexander"
              width={22}
              height={22}
              className="w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-xs"
              loading="eager"
            />
          </Link>
        </div>

        {/* Center: Refined Apple-style Segmented Glass Pill */}
        <div className="flex items-center justify-center shrink-0">
          <nav
            aria-label="Navegação principal"
            className="pointer-events-auto flex items-center gap-0.5 p-0.5 sm:p-1 rounded-full bg-background/75 dark:bg-zinc-900/70 backdrop-blur-xl ring-1 ring-black/[0.07] dark:ring-white/[0.09] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.04)] dark:shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_8px_24px_rgba(0,0,0,0.35)] shrink-0"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative h-7 sm:h-8 px-2.5 min-[380px]:px-3 sm:px-4 flex items-center text-[11px] sm:text-[13px] font-medium whitespace-nowrap transition-colors duration-150 rounded-full cursor-pointer touch-manipulation select-none active:scale-[0.97] focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground',
                    isActive
                      ? 'text-foreground'
                      : 'text-muted-foreground/80 hover:text-foreground',
                  )}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 rounded-full z-0 bg-foreground/[0.07] dark:bg-white/[0.11] ring-1 ring-black/[0.05] dark:ring-white/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]"
                      initial={false}
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Unified Apple-style Utility Pill (Language + Theme) */}
        <div className="flex items-center justify-end min-w-0">
          <div className="pointer-events-auto inline-flex items-center p-0.5 rounded-full bg-background/75 dark:bg-zinc-900/70 backdrop-blur-xl ring-1 ring-black/[0.07] dark:ring-white/[0.09] shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_4px_12px_rgba(0,0,0,0.25)]">
            <LanguageToggle />
            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-border/60 mx-0.5"
            />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
