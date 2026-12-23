import { PortfolioShell } from '@/components/portfolio-shell';
import { siteConfig } from '@/config/site';
import { getServerLocale } from '@/lib/locale';
import { getPortfolioData } from '@/lib/portfolio-data';
import type { Metadata } from 'next';

const thumbnail = {
  url: 'https://ialexanderbrito.dev/projects.jpeg',
  width: 1200,
  height: 630,
  alt: 'Projetos • Alexander',
  type: 'image/jpeg',
};

export const metadata: Metadata = {
  title: 'Projetos',
  description:
    'Produtos digitais, SaaS, aplicações web e mobile, e projetos de código aberto desenvolvidos por Alexander.',
  alternates: {
    canonical: 'https://ialexanderbrito.dev/projects',
    languages: {
      'pt-BR': 'https://ialexanderbrito.dev/projects',
      'en-US': 'https://ialexanderbrito.dev/projects',
    },
  },
  openGraph: {
    title: 'Projetos • Alexander',
    description:
      'Produtos digitais, SaaS, aplicações web e mobile, e projetos de código aberto desenvolvidos por Alexander.',
    type: 'website',
    url: 'https://ialexanderbrito.dev/projects',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    alternateLocale: siteConfig.localeAlternate,
    images: [thumbnail],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projetos • Alexander',
    description:
      'Produtos digitais, SaaS, aplicações web e mobile, e projetos de código aberto desenvolvidos por Alexander.',
    site: '@ialexanderbrito',
    creator: '@ialexanderbrito',
    images: [thumbnail.url],
  },
};

export default async function ProjectsPage() {
  const locale = await getServerLocale();
  const data = await getPortfolioData(locale);

  return (
    <PortfolioShell
      initialTab="projects"
      projects={data.projects}
      about={data.about}
      experiences={data.experiences}
    />
  );
}
