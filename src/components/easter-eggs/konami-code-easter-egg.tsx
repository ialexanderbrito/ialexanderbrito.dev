'use client';

import { useEffect, useRef, useState } from 'react';
import Confetti from 'react-confetti';

import { useLanguage } from '@/context/language-context';
import { toast } from '@/hooks';

import {
  formatEasterEggProgress,
  recordEasterEggDiscovery,
} from './easter-egg-progress';

const KONAMI_KEYS = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function KonamiCodeEasterEgg() {
  const { locale } = useLanguage();
  const localeRef = useRef(locale);
  const bufferRef = useRef<string[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        (event.target instanceof HTMLElement && event.target.isContentEditable)
      ) {
        return;
      }

      const normalizedKey =
        event.key.length === 1 ? event.key.toLowerCase() : event.key;

      if (!KONAMI_KEYS.includes(normalizedKey)) {
        bufferRef.current = [];
        return;
      }

      const nextBuffer = [...bufferRef.current, normalizedKey].slice(
        -KONAMI_KEYS.length,
      );
      bufferRef.current = nextBuffer;

      const isMatch =
        nextBuffer.length === KONAMI_KEYS.length &&
        nextBuffer.every((key, index) => key === KONAMI_KEYS[index]);

      if (isMatch) {
        bufferRef.current = [];
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;

        window.scrollTo({
          top: 0,
          left: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });

        if (!prefersReducedMotion) {
          setShowConfetti(true);
        }

        const isEn = localeRef.current === 'en';
        const { count, total } = recordEasterEggDiscovery('konami');
        const progressText = formatEasterEggProgress(
          count,
          total,
          localeRef.current,
        );

        toast({
          title: isEn ? 'Konami Code unlocked' : 'Código Konami desbloqueado',
          description: isEn
            ? `Classic cheat code detected. ${progressText}`
            : `Código clássico detectado. ${progressText}`,
          duration: 8000,
        });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (showConfetti && windowDimensions.width > 0) {
    return (
      <div
        className="fixed inset-0 z-50 pointer-events-none"
        aria-hidden="true"
      >
        <Confetti
          width={windowDimensions.width}
          height={windowDimensions.height}
          recycle={false}
          numberOfPieces={450}
          gravity={0.22}
          onConfettiComplete={() => setShowConfetti(false)}
        />
      </div>
    );
  }

  return null;
}
