import { SITE_URL } from '../data/club.js';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
