export type Locale = 'pt_BR' | 'en';

export const translations = {
  pt_BR: {
    nav: {
      home: 'Início',
      about: 'Sobre',
      projects: 'Projetos',
      toggleTheme: 'Alternar tema',
      toggleLang: 'Mudar para Inglês',
    },
    home: {
      title: 'Alexander',
      subtitle:
        'Especialista em Frontend, Mobile e soluções integradas com Inteligência Artificial.',
      bio1: 'Com mais de 7 anos de experiência em engenharia de software, construo aplicações web de alta performance e experiências mobile escaláveis, integrando fluxos e modelos de IA para criar produtos modernos e eficientes.',
      bio2Prefix: 'Domínio aprofundado no ecossistema ',
      bio2Suffix:
        ' e na integração de agentes, APIs de IA e automações inteligentes.',
      ctaProjects: 'Explorar projetos',
      ctaAbout: 'Sobre minha trajetória',
    },
    about: {
      greeting: 'Opa, sou Alexander',
      subtitle: 'Especialista em Frontend, Mobile & IA',
      defaultBio: 'Desenvolvedor Front-end Sênior Web e Mobile.',
      trajectoryTitle: 'Trajetória Profissional',
      trajectorySubtitle: 'Histórico de atuações e cargos',
      present: 'Presente',
    },
    projects: {
      searchPlaceholder: 'Buscar projeto por nome ou tecnologia...',
      saasTitle: 'SaaS',
      otherTitle: 'Outros projetos',
      emptyTitle: 'Nenhum projeto encontrado',
      emptyDescription:
        'Nenhum projeto corresponde ao termo de busca informado.',
      clearSearch: 'Limpar busca',
      clearSearchInput: 'Limpar campo de busca',
      viewProject: 'Acessar projeto',
      viewRepo: 'Ver repositório',
    },
    footer: {
      githubAria: 'GitHub de Alexander',
      linkedinAria: 'LinkedIn de Alexander',
      twitterAria: 'Perfil no X (Twitter) de Alexander',
      emailAria: 'Enviar e-mail para Alexander',
      emailTitle: 'E-mail',
    },
    notFound: {
      code: '404 · Rota não encontrada',
      title: 'Página não encontrada',
      description:
        'O endereço acessado não existe, foi movido ou está temporariamente indisponível.',
      backHome: 'Voltar ao início',
      exploreProjects: 'Ver projetos',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      toggleTheme: 'Toggle theme',
      toggleLang: 'Switch to Portuguese',
    },
    home: {
      title: 'Alexander',
      subtitle:
        'Specialist in Frontend, Mobile, and solutions integrated with Artificial Intelligence.',
      bio1: 'With over 7 years of software engineering experience, I build high-performance web applications and scalable mobile experiences, integrating AI workflows and models to craft modern, efficient products.',
      bio2Prefix: 'Deep expertise across the ',
      bio2Suffix:
        ' ecosystem, as well as integrating autonomous agents, AI APIs, and intelligent automations.',
      ctaProjects: 'Explore projects',
      ctaAbout: 'About my journey',
    },
    about: {
      greeting: "Hey, I'm Alexander",
      subtitle: 'Frontend, Mobile & AI Specialist',
      defaultBio: 'Senior Web & Mobile Front-end Developer.',
      trajectoryTitle: 'Career History',
      trajectorySubtitle: 'Roles and company experience',
      present: 'Present',
    },
    projects: {
      searchPlaceholder: 'Search projects by name or technology...',
      saasTitle: 'SaaS',
      otherTitle: 'Other projects',
      emptyTitle: 'No projects found',
      emptyDescription: 'No projects matched the search criteria.',
      clearSearch: 'Clear search',
      clearSearchInput: 'Clear search input',
      viewProject: 'Visit project',
      viewRepo: 'View repository',
    },
    footer: {
      githubAria: "Alexander's GitHub",
      linkedinAria: "Alexander's LinkedIn",
      twitterAria: "Alexander's X (Twitter) profile",
      emailAria: 'Send an email to Alexander',
      emailTitle: 'Email',
    },
    notFound: {
      code: '404 · Route not found',
      title: 'Page not found',
      description:
        'The requested URL does not exist, was moved, or is temporarily unavailable.',
      backHome: 'Back to home',
      exploreProjects: 'View projects',
    },
  },
} as const;

export function formatJobType(
  typeJob: string | undefined | null,
  locale: Locale,
): string {
  if (!typeJob) return '';
  if (locale !== 'en') return typeJob;

  const normalized = typeJob.trim().toLowerCase();
  if (normalized.includes('remoto')) return 'Remote';
  if (normalized.includes('hibrid') || normalized.includes('híbrid'))
    return 'Hybrid';
  if (normalized.includes('presencial')) return 'On-site';

  return typeJob;
}
