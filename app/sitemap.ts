import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// /health-agent is left out while the demo backend is down.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, { url: `${SITE_URL}/schedule` }];
}
