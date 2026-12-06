import type { MetadataRoute } from 'next';
import { business } from '../data/business';
import { publicRoutes } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({ url: new URL(route, business.site).href }));
}
