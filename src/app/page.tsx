import { PortfolioShell } from '@/components/portfolio-shell';
import { siteConfig } from '@/config/site';
import { getServerLocale } from '@/lib/locale';
import { getPortfolioData } from '@/lib/portfolio-data';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const isEn = locale === 'en';

  const title = isEn ? siteConfig.titleEn : siteConfig.title;
  const description = isEn ? siteConfig.descriptionEn : siteConfig.description;
  const thumbnail = {
    url: siteConfig.ogImage,
    width: 1200,
    height: 630,
    alt: title,
    type: 'image/jpeg',
  };

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: siteConfig.url,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      firstName: 'Alexander',
      username: siteConfig.username,
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: isEn ? 'en_US' : 'pt_BR',
      alternateLocale: isEn ? ['pt_BR'] : ['en_US'],
      images: [thumbnail],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@ialexanderbrito',
      creator: '@ialexanderbrito',
      images: [thumbnail.url],
    },
  };
}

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
