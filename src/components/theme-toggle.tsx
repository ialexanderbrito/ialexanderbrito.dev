'use client';

import { useCallback, useRef } from 'react';

import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { Moon02Icon, Sun02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggleTheme = useCallback(async () => {
    if (!buttonRef.current) return;

    const isDark = resolvedTheme === 'dark';
    const newTheme = isDark ? 'light' : 'dark';

    if (
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setTheme(newTheme);
      return;
    }

    await document.startViewTransition(() => {
      flushSync(() => {
        setTheme(newTheme);
      });
    }).ready;

    const { top, left, width, height } =
      buttonRef.current.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const maxRadius = Math.hypot(
      Math.max(left, window.innerWidth - left),
      Math.max(top, window.innerHeight - top),
    );

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 400,
        easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
        pseudoElement: '::view-transition-new(root)',
      },
    );
  }, [resolvedTheme, setTheme]);

  return (
    <Button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      variant="ghost"
      size="icon"
      aria-label={t.nav.toggleTheme}
      title={t.nav.toggleTheme}
      className="relative rounded-full h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] dark:hover:bg-white/[0.08] transition-[color,background-color,transform] duration-150 cursor-pointer shrink-0 touch-manipulation after:absolute after:-inset-1 after:content-['']"
    >
      <HugeiconsIcon
        icon={Sun02Icon}
        size={16}
        strokeWidth={1.5}
        className="rotate-0 scale-100 opacity-100 transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] dark:-rotate-45 dark:scale-90 dark:opacity-0 text-muted-foreground hover:text-foreground"
      />
      <HugeiconsIcon
        icon={Moon02Icon}
        size={16}
        strokeWidth={1.5}
        className="absolute rotate-45 scale-90 opacity-0 transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] dark:rotate-0 dark:scale-100 dark:opacity-100 text-muted-foreground hover:text-foreground"
      />
      <span className="sr-only">{t.nav.toggleTheme}</span>
    </Button>
  );
}
