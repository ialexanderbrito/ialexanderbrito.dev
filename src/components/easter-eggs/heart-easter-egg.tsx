'use client';

import { useEffect, useState } from 'react';

import { useLanguage } from '@/context/language-context';
import { toast } from '@/hooks';
import { getSessionStorageItem } from '@/lib/session-storage';
import { cn } from '@/lib/utils';
import { FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import {
  formatEasterEggProgress,
  recordEasterEggDiscovery,
} from './easter-egg-progress';

export function HeartEasterEgg() {
  const { locale } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [clickCount, setClickCount] = useState(0);
  const [isFilled, setIsFilled] = useState(false);
  const heartFoundKey = '@ialexanderbrito:heartEasterEggFound';

  const handleHeartClick = () => {
    if (getSessionStorageItem(heartFoundKey)) {
      setIsFilled(true);
      return;
    }

    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 7) {
      setIsFilled(true);
      sessionStorage.setItem(heartFoundKey, 'true');
      const { count, total } = recordEasterEggDiscovery('heart');
      const progressText = formatEasterEggProgress(count, total, locale);

      toast({
        title:
          locale === 'en'
            ? 'Secret heart unlocked'
            : 'Coração secreto desbloqueado',
        description:
          locale === 'en'
            ? `You found the secret heart in 7 clicks. ${progressText}`
            : `Você encontrou o coração secreto em 7 cliques. ${progressText}`,
        duration: 6000,
      });
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsFilled(!!getSessionStorageItem(heartFoundKey));
    }
  }, []);

  // Progressive tactile hint on clicks 4, 5, and 6
  const hintScaleClass = !isFilled
    ? clickCount === 4
      ? 'scale-105'
      : clickCount === 5
        ? 'scale-110'
        : clickCount === 6
          ? 'scale-125'
          : ''
    : '';

  return (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground select-none">
      <span>{locale === 'en' ? 'Made with' : 'Feito com'}</span>
      <button
        type="button"
        onClick={handleHeartClick}
        aria-label={
          locale === 'en' ? 'Secret heart easter egg' : 'Coração secreto'
        }
        className={cn(
          'inline-flex items-center justify-center rounded-sm cursor-pointer transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-125 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground touch-manipulation',
          hintScaleClass,
        )}
      >
        <HugeiconsIcon
          icon={FavouriteIcon}
          size={14}
          strokeWidth={1.5}
          className={cn(
            'text-red-500 transition-colors duration-150',
            isFilled
              ? 'fill-red-500'
              : clickCount === 6
                ? 'fill-red-500/35'
                : '',
          )}
        />
      </button>
      <span>
        {locale === 'en' ? 'by Alexander' : 'por Alexander'} © {currentYear}
      </span>
    </div>
  );
}
