'use client';

import * as React from 'react';

import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';

export function LanguageToggle() {
  const { locale, toggleLocale, t } = useLanguage();

  return (
    <Button
      type="button"
      onClick={toggleLocale}
      variant="ghost"
      size="sm"
      aria-label={t.nav.toggleLang}
      title={t.nav.toggleLang}
      className="relative rounded-full h-7 w-7 sm:h-8 sm:w-8 p-0 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-foreground/[0.06] dark:hover:bg-white/[0.08] transition-[color,background-color,transform] duration-150 cursor-pointer select-none shrink-0 touch-manipulation after:absolute after:-inset-1 after:content-['']"
    >
      <span className="text-[11px] font-medium tracking-tight font-sans">
        {locale === 'en' ? 'EN' : 'PT'}
      </span>
      <span className="sr-only">{t.nav.toggleLang}</span>
    </Button>
  );
}
