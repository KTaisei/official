import type { MetadataRoute } from 'next';
import data from '../content/projects.json';
import { siteUrl } from './seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['/', '/about/', '/works/', '/resources/', '/contact/'].map(path => ({ url: siteUrl(path) })),
    ...data.projects.map(project => ({
      url: siteUrl('/works/' + encodeURIComponent(project.slug) + '/'),
      ...(project.updatedAt && /^\d{4}-\d{2}-\d{2}$/.test(project.updatedAt)
        ? { lastModified: project.updatedAt } : {}),
    })),
  ];
}
