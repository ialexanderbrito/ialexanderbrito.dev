'use client';

import { useEffect, useRef } from 'react';

import { useLanguage } from '@/context/language-context';
import { toast } from '@/hooks';
import { useTimeOfDay } from '@/hooks/use-time-of-day';
import { getSessionStorageItem } from '@/lib/session-storage';

import {
  formatEasterEggProgress,
  recordEasterEggDiscovery,
} from './easter-egg-progress';

let hasPrintedConsoleBanner = false;

export function ConsoleEasterEgg() {
  const { locale } = useLanguage();
  const timeOfDay = useTimeOfDay();
  const localeRef = useRef(locale);

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  useEffect(() => {
    if (!hasPrintedConsoleBanner) {
      hasPrintedConsoleBanner = true;

      const isEn = localeRef.current === 'en';
      const greeting = isEn
        ? timeOfDay === 'dia'
          ? 'a great morning'
          : timeOfDay === 'tarde'
            ? 'a great afternoon'
            : 'a great evening'
        : timeOfDay === 'dia'
          ? 'um bom dia'
          : timeOfDay === 'tarde'
            ? 'uma boa tarde'
            : 'uma boa noite';

      console.log(
        isEn
          ? '%cHey there, curious builder.'
          : '%cOpa, inspecionando o código por aqui?',
        'font-size: 1.25rem; font-weight: 700; color: #a1a1aa;',
      );
      console.log(
        isEn
          ? 'Source code: https://github.com/ialexanderbrito/ialexanderbrito.dev'
          : 'Código-fonte: https://github.com/ialexanderbrito/ialexanderbrito.dev',
      );
      console.log(
        isEn
          ? `Let's connect: https://www.linkedin.com/in/ialexanderbrito — Have ${greeting}!`
          : `Vamos conversar: https://www.linkedin.com/in/ialexanderbrito — Tenha ${greeting}!`,
      );
    }

    const showEasterEggUnlockedAlert = () => {
      if (getSessionStorageItem('@ialexanderbrito:unlockedConsoleEasterEgg')) {
        return;
      }

      const isEn = localeRef.current === 'en';
      const { count, total } = recordEasterEggDiscovery('console');
      const progressText = formatEasterEggProgress(
        count,
        total,
        localeRef.current,
      );

      toast({
        title: isEn ? 'Curious mind detected' : 'Curioso detectado',
        description: isEn
          ? `Check DevTools for a message. ${progressText}`
          : `Abra o DevTools para ver a mensagem. ${progressText}`,
        duration: 7000,
      });
      sessionStorage.setItem(
        '@ialexanderbrito:unlockedConsoleEasterEgg',
        'true',
      );
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (
        event.key === 'F12' ||
        ((event.ctrlKey || event.metaKey) &&
          (event.shiftKey || event.altKey) &&
          (key === 'i' || key === 'j' || key === 'c'))
      ) {
        showEasterEggUnlockedAlert();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [timeOfDay]);

  return null;
}
