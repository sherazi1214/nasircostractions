import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/url';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/services', '/projects', '/gallery', '/contact', '/portfolio'].map((p) => ({
    url: siteUrl + p, lastModified: new Date(), changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7
  }));
}
