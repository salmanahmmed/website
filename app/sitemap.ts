import type { MetadataRoute } from 'next';
import { products } from '@/lib/mock-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  return [
    '', '/shop', '/contact', '/privacy', '/terms', ...products.map((p) => `/product/${p.slug}`)
  ].map((path) => ({ url: `${base}${path}`, changeFrequency: 'weekly', priority: path === '' ? 1 : 0.7 }));
}
