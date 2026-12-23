import { Locale } from '@/config/translations';
import { cookies } from 'next/headers';

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get('NEXT_LOCALE')?.value as
    Locale | undefined;
  return localeCookie === 'en' ? 'en' : 'pt_BR';
}
