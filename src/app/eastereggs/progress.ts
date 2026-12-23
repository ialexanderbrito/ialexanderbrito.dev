import { Locale } from '@/config/translations';

export type EasterEggId = 'heart' | 'console' | 'konami';

const STORAGE_KEY = '@ialexanderbrito:easterEggsFound';
const TOTAL_EASTER_EGGS = 3;

export function getDiscoveredEasterEggs(): EasterEggId[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is EasterEggId =>
        id === 'heart' || id === 'console' || id === 'konami',
    );
  } catch {
    return [];
  }
}

export function recordEasterEggDiscovery(id: EasterEggId) {
  const current = getDiscoveredEasterEggs();
  const isNew = !current.includes(id);
  const next = isNew ? [...current, id] : current;

  if (typeof window !== 'undefined' && isNew) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }

  return {
    count: next.length,
    total: TOTAL_EASTER_EGGS,
    isNew,
    isAllFound: next.length >= TOTAL_EASTER_EGGS,
  };
}

export function formatEasterEggProgress(
  count: number,
  total: number,
  locale: Locale,
) {
  if (count >= total) {
    return locale === 'en'
      ? `All ${total}/${total} easter eggs discovered!`
      : `Todos os ${total}/${total} easter eggs encontrados!`;
  }

  return locale === 'en'
    ? `Easter egg ${count}/${total} discovered.`
    : `Easter egg ${count}/${total} encontrado.`;
}
