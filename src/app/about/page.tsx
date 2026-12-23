import { AboutJsonLd } from '@/components/json-ld';
import { PortfolioShell } from '@/components/portfolio-shell';
import { siteConfig } from '@/config/site';
import { getServerLocale } from '@/lib/locale';
import { getPortfolioData } from '@/lib/portfolio-data';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const isEn = locale === 'en';

  const title = isEn ? 'About' : 'Sobre';
  const fullTitle = `${title} • ${siteConfig.shortName}`;
  const description = isEn
    ? 'Meet Alexander (ialexanderbrito): Senior Software Engineer with 7+ years in React, Next.js, React Native & AI, currently at Localiza&Co and creator of uollet.'
    : 'Conheça Alexander (ialexanderbrito): Engenheiro Front-end Sênior com 7+ anos em React, Next.js, React Native e IA, atuando na Localiza&Co e criador do uollet.';
  const url = `${siteConfig.url}/about`;

  const thumbnail = {
    url: siteConfig.aboutOgImage,
    width: 1200,
    height: 630,
    alt: fullTitle,
    type: 'image/jpeg',
  };

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      type: 'profile',
      firstName: 'Alexander',
      username: siteConfig.username,
      url,
      siteName: siteConfig.name,
      locale: isEn ? 'en_US' : 'pt_BR',
      alternateLocale: isEn ? ['pt_BR'] : ['en_US'],
      images: [thumbnail],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      site: '@ialexanderbrito',
      creator: '@ialexanderbrito',
      images: [thumbnail.url],
    },
  };
}

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const locale = await getServerLocale();
  const data = await getPortfolioData(locale);

  return (
    <>
      <AboutJsonLd locale={locale} experiences={data.experiences} />
      <PortfolioShell
        initialTab="about"
        projects={data.projects}
        about={data.about}
        experiences={data.experiences}
      />
    </>
  );
}
