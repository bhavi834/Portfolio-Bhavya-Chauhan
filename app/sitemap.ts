import type { MetadataRoute } from 'next';
import { siteOrigin } from './lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL('/', siteOrigin).href, changeFrequency: 'monthly', priority: 1 }];
}
