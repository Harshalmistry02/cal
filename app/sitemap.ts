import type { MetadataRoute } from 'next';
import { appRoutes } from '@/lib/routes';
import { absoluteUrl } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl(appRoutes.home),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
