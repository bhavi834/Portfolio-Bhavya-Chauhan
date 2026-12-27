import type { MetadataRoute } from 'next';
import { research } from './data';
import { siteOrigin } from './lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL('/', siteOrigin).href, changeFrequency: 'monthly', priority: 1 },
    ...research.flatMap(item => item.links.filter(link => link.href.endsWith('.pdf')).map(link => ({ url: new URL(link.href, siteOrigin).href, changeFrequency: 'yearly' as const, priority: 0.5 }))),
  ];
}
