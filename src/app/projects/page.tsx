import { ProjectsJsonLd } from '@/components/json-ld';
import { PortfolioShell } from '@/components/portfolio-shell';
import { siteConfig } from '@/config/site';
import { getServerLocale } from '@/lib/locale';
import { getPortfolioData } from '@/lib/portfolio-data';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const isEn = locale === 'en';

  const title = isEn ? 'Projects' : 'Projetos';
  const fullTitle = `${title} • ${siteConfig.shortName}`;
  const description = isEn
    ? 'Digital products, SaaS and open-source projects built by Alexander: uollet financial SaaS, interactive web apps and mobile tools with React, Next.js & TypeScript.'
    : 'Projetos e produtos digitais desenvolvidos por Alexander: uollet (SaaS financeiro), ferramentas open source e apps web e mobile com React, Next.js e TypeScript.';
  const url = `${siteConfig.url}/projects`;

  const thumbnail = {
    url: siteConfig.projectsOgImage,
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
      type: 'website',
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

export default async function ProjectsPage() {
  const locale = await getServerLocale();
  const data = await getPortfolioData(locale);

  return (
    <>
      <ProjectsJsonLd locale={locale} projects={data.projects} />
      <PortfolioShell
        initialTab="projects"
        projects={data.projects}
        about={data.about}
        experiences={data.experiences}
      />
    </>
  );
}
