import { siteConfig } from '@/config/site';
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    {
      path: '',
      priority: 1.0,
      changeFrequency: 'weekly' as const,
      images: [siteConfig.ogImage],
    },
    {
      path: '/about',
      priority: 0.85,
      changeFrequency: 'monthly' as const,
      images: [siteConfig.aboutOgImage],
    },
    {
      path: '/projects',
      priority: 0.9,
      changeFrequency: 'weekly' as const,
      images: [siteConfig.projectsOgImage],
    },
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.images,
  }));
}
