import { PortfolioShell } from '@/components/portfolio-shell';
import { siteConfig } from '@/config/site';
import { getServerLocale } from '@/lib/locale';
import { getPortfolioData } from '@/lib/portfolio-data';
import type { Metadata } from 'next';

const thumbnail = {
  url: 'https://ialexanderbrito.dev/og.jpeg',
  width: 1200,
  height: 630,
  alt: 'Alexander • Especialista Frontend, Mobile & IA',
  type: 'image/jpeg',
};

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: 'https://ialexanderbrito.dev',
    languages: {
      'pt-BR': 'https://ialexanderbrito.dev',
      'en-US': 'https://ialexanderbrito.dev',
    },
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: 'profile',
    url: 'https://ialexanderbrito.dev',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    alternateLocale: siteConfig.localeAlternate,
    images: [thumbnail],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    site: '@ialexanderbrito',
    creator: '@ialexanderbrito',
    images: [thumbnail.url],
  },
};

export default async function HomePage() {
  const locale = await getServerLocale();
  const data = await getPortfolioData(locale);

  return (
    <PortfolioShell
      initialTab="home"
      projects={data.projects}
      about={data.about}
      experiences={data.experiences}
    />
  );
}
