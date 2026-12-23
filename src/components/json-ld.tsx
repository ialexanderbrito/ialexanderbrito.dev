import { siteConfig } from '@/config/site';
import { Experience } from '@/interfaces/experience';
import { Project } from '@/interfaces/project';
import { PortfolioLocale } from '@/lib/portfolio-data';

interface JsonLdProps {
  locale?: PortfolioLocale;
}

export function JsonLd({ locale = 'pt_BR' }: JsonLdProps) {
  const isEn = locale === 'en';

  const faqItems = isEn
    ? [
        {
          question: 'Who is Alexander (ialexanderbrito)?',
          answer:
            'Alexander (ialexanderbrito) is a Senior Software Engineer and Frontend, Mobile & AI Specialist from Brazil with 7+ years of experience building scalable web and mobile applications with React, Next.js, React Native, and TypeScript. He currently works at Localiza&Co and is the creator of uollet.',
        },
        {
          question:
            'What are Alexander’s core technologies and engineering specialties?',
          answer:
            'React, Next.js (App Router & Server Components), React Native, Expo, TypeScript, Tailwind CSS, GraphQL, Design Systems architecture, Core Web Vitals optimization, and AI/LLM integrations (OpenAI, Claude, Gemini, autonomous agents).',
        },
        {
          question: 'What products and projects has Alexander built?',
          answer:
            'He created uollet (a personal finance SaaS built end-to-end from Figma to production) alongside open-source and web products like mirio (collaborative whiteboard), Kings League Simulator, CryptoMarket, and The Movies.',
        },
        {
          question: 'How can I contact Alexander?',
          answer:
            'You can reach Alexander via email at eu@ialexanderbrito.dev, or connect on GitHub (https://github.com/ialexanderbrito) and LinkedIn (https://linkedin.com/in/ialexanderbrito).',
        },
      ]
    : [
        {
          question: 'Quem é Alexander (ialexanderbrito)?',
          answer:
            'Alexander (ialexanderbrito) é um Engenheiro de Software Sênior e Especialista em Frontend, Mobile e IA com mais de 7 anos de experiência construindo aplicações web e mobile escaláveis com React, Next.js, React Native e TypeScript. Atua na Localiza&Co e é criador do uollet.',
        },
        {
          question:
            'Quais são as principais tecnologias e competências de Alexander?',
          answer:
            'Especialista em React, Next.js (App Router e Server Components), React Native, Expo, TypeScript, Tailwind CSS, GraphQL, arquitetura de Design Systems, otimização de Core Web Vitals e integração de modelos e agentes de Inteligência Artificial.',
        },
        {
          question: 'Quais produtos e projetos Alexander desenvolveu?',
          answer:
            'Criador do uollet (SaaS de controle financeiro pessoal concebido e construído do zero até produção), além de projetos web e open source como mirio (whiteboard colaborativo), Kings League Simulador, CryptoMarket e The Movies.',
        },
        {
          question: 'Como entrar em contato com Alexander?',
          answer:
            'Você pode entrar em contato pelo e-mail eu@ialexanderbrito.dev ou pelos perfis oficiais no GitHub (https://github.com/ialexanderbrito) e LinkedIn (https://linkedin.com/in/ialexanderbrito).',
        },
      ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteConfig.url}/#person`,
        name: siteConfig.name,
        givenName: 'Alexander',
        alternateName: [siteConfig.username, 'Alexander Brito'],
        url: siteConfig.url,
        mainEntityOfPage: {
          '@id': `${siteConfig.url}/#profilepage`,
        },
        image: {
          '@type': 'ImageObject',
          url: siteConfig.aboutOgImage,
          width: 1200,
          height: 630,
        },
        jobTitle: isEn
          ? 'Senior Software Engineer · Frontend, Mobile & AI Specialist'
          : 'Engenheiro de Software Sênior · Especialista em Frontend, Mobile & IA',
        description: isEn ? siteConfig.descriptionEn : siteConfig.description,
        email: `mailto:${siteConfig.email}`,
        worksFor: {
          '@type': 'Organization',
          name: 'Localiza&Co',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Universidade do Grande Rio (Unigranrio)',
        },
        owns: {
          '@type': 'SoftwareApplication',
          name: 'uollet',
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Web, iOS, Android',
          url: siteConfig.links.uollet,
        },
        hasOccupation: {
          '@type': 'Occupation',
          name: 'Senior Front-end & Mobile Software Engineer',
          occupationLocation: {
            '@type': 'Country',
            name: 'Brazil',
          },
          skills:
            'React, Next.js, React Native, Expo, TypeScript, Tailwind CSS, GraphQL, Design Systems, Web Performance, Artificial Intelligence',
        },
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'BR',
        },
        sameAs: [
          siteConfig.links.github,
          siteConfig.links.linkedin,
          siteConfig.links.twitter,
          siteConfig.links.uollet,
        ],
        knowsAbout: [
          'React',
          'Next.js',
          'React Native',
          'Expo',
          'TypeScript',
          'JavaScript',
          'Tailwind CSS',
          'Design Systems',
          'Artificial Intelligence',
          'AI Agents',
          'LLM Integration',
          'GraphQL',
          'Node.js',
          'Web Performance',
          'Core Web Vitals',
          'Frontend Architecture',
          'Mobile Development',
          'SaaS Engineering',
        ],
        knowsLanguage: ['pt-BR', 'en'],
        nationality: {
          '@type': 'Country',
          name: 'Brazil',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        alternateName: ['Alexander • Portfolio', 'ialexanderbrito.dev'],
        description: isEn ? siteConfig.descriptionEn : siteConfig.description,
        publisher: {
          '@id': `${siteConfig.url}/#person`,
        },
        author: {
          '@id': `${siteConfig.url}/#person`,
        },
        inLanguage: ['pt-BR', 'en'],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: isEn ? siteConfig.titleEn : siteConfig.title,
        inLanguage: isEn ? 'en' : 'pt-BR',
        isPartOf: {
          '@id': `${siteConfig.url}/#website`,
        },
        about: {
          '@id': `${siteConfig.url}/#person`,
        },
        mainEntity: {
          '@id': `${siteConfig.url}/#person`,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteConfig.url}/#faq`,
        inLanguage: isEn ? 'en' : 'pt-BR',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface AboutJsonLdProps {
  locale: PortfolioLocale;
  experiences: Experience[];
}

export function AboutJsonLd({ locale, experiences }: AboutJsonLdProps) {
  const isEn = locale === 'en';
  const uniqueCompanies = Array.from(
    new Set(experiences.map((e) => e.companyName?.trim()).filter(Boolean)),
  );

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isEn ? 'Home' : 'Início',
            item: siteConfig.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'About' : 'Sobre',
            item: `${siteConfig.url}/about`,
          },
        ],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteConfig.url}/about#profilepage`,
        url: `${siteConfig.url}/about`,
        name: isEn ? 'About • Alexander' : 'Sobre • Alexander',
        inLanguage: isEn ? 'en' : 'pt-BR',
        isPartOf: { '@id': `${siteConfig.url}/#website` },
        mainEntity: {
          '@id': `${siteConfig.url}/#person`,
          ...(uniqueCompanies.length > 0 && {
            affiliation: uniqueCompanies.map((company) => ({
              '@type': 'Organization',
              name: company,
            })),
          }),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ProjectsJsonLdProps {
  locale: PortfolioLocale;
  projects: Project[];
}

export function ProjectsJsonLd({ locale, projects }: ProjectsJsonLdProps) {
  const isEn = locale === 'en';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isEn ? 'Home' : 'Início',
            item: siteConfig.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'Projects' : 'Projetos',
            item: `${siteConfig.url}/projects`,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${siteConfig.url}/projects#collection`,
        url: `${siteConfig.url}/projects`,
        name: isEn ? 'Projects • Alexander' : 'Projetos • Alexander',
        description: isEn
          ? 'Digital products, SaaS and open-source projects built by Alexander with React, Next.js, React Native and TypeScript.'
          : 'Produtos digitais, SaaS e projetos open source desenvolvidos por Alexander com React, Next.js, React Native e TypeScript.',
        inLanguage: isEn ? 'en' : 'pt-BR',
        isPartOf: { '@id': `${siteConfig.url}/#website` },
        author: { '@id': `${siteConfig.url}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'SoftwareApplication',
              name: project.name,
              description: project.description,
              applicationCategory:
                project.category?.toLowerCase() === 'saas'
                  ? 'BusinessApplication'
                  : 'WebApplication',
              operatingSystem: 'Web',
              url:
                project.urlProject ||
                project.urlRepo ||
                `${siteConfig.url}/projects`,
              ...(project.urlRepo && {
                sameAs: project.urlRepo,
              }),
              ...(project.thumbnail?.url && {
                image: project.thumbnail.url,
              }),
              ...(project.technologies?.length > 0 && {
                keywords: project.technologies
                  .map((tech) => tech.name)
                  .join(', '),
              }),
              ...(project.createdAt && {
                dateCreated: project.createdAt,
              }),
              author: { '@id': `${siteConfig.url}/#person` },
            },
          })),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
