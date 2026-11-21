import type { MetadataRoute } from 'next';
import { stories } from '@/data/stories';
export default function sitemap(): MetadataRoute.Sitemap { const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://ruhulengineering.com'; return ['', '/stories', '/about', '/capabilities', '/contact', ...stories.map(s => `/stories/${s.slug}`)].map(path => ({ url: `${base}${path}` })); }
