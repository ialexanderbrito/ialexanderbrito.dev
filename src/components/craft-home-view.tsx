'use client';

import * as React from 'react';

import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language';
import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

interface CraftHomeViewProps {
  onNavigateTab: (tab: 'projects' | 'about') => void;
}

export function CraftHomeView({ onNavigateTab }: CraftHomeViewProps) {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-2xl my-auto">
      <section className="space-y-6 sm:space-y-7">
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-[-0.035em] leading-[1.06] text-foreground text-balance">
            {t.home.title}
          </h1>

          <p className="text-base sm:text-xl text-muted-foreground font-normal leading-relaxed text-balance">
            {t.home.subtitle}
          </p>
        </div>

        <div className="space-y-3 text-sm sm:text-[15px] text-muted-foreground/90 leading-relaxed font-normal text-pretty">
          <p>{t.home.bio1}</p>
          <p>
            {t.home.bio2Prefix}
            <strong className="text-foreground font-medium">React</strong>,{' '}
            <strong className="text-foreground font-medium">Next.js</strong>,{' '}
            <strong className="text-foreground font-medium">
              React Native / Expo
            </strong>
            ,{' '}
            <strong className="text-foreground font-medium">TypeScript</strong>
            {t.home.bio2Suffix}
          </p>
        </div>

        {/* Clean Primary & Secondary Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            type="button"
            size="default"
            onClick={() => onNavigateTab('projects')}
            className="rounded-full px-5 h-10 text-xs sm:text-sm font-medium gap-2 group cursor-pointer shadow-xs"
          >
            <span>{t.home.ctaProjects}</span>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={15}
              strokeWidth={1.5}
              className="transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1"
            />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="default"
            onClick={() => onNavigateTab('about')}
            className="rounded-full px-4 h-10 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/40 cursor-pointer"
          >
            <span>{t.home.ctaAbout}</span>
          </Button>
        </div>
      </section>
    </div>
  );
}
