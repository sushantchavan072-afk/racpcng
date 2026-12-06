import { SITE_URL, avenues, events, posts } from '../data/club.js';

const STATIC = ['', '/about', '/teams', '/avenues', '/events', '/blog', '/gallery', '/reviews', '/sponsorship', '/contact', '/join',
  '/bod-application', '/faqs', '/district-3131', '/rotary-information', '/privacy-policy', '/terms-and-conditions'];

const MAIN = ['', '/about', '/events', '/join', '/avenues', '/contact'];

export default function sitemap() {
  const now = new Date();
  return [
    ...STATIC.map((path) => ({ path, lastModified: now, changeFrequency: path === '/events' ? 'weekly' : 'monthly', priority: path ? (MAIN.includes(path) ? 0.8 : 0.5) : 1 })),
    ...avenues.map((a) => ({ path: `/avenues/${a.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 })),
    ...events.map((e) => ({ path: `/events/${e.slug}`, lastModified: new Date(e.date), changeFrequency: 'monthly', priority: 0.6 })),
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly', priority: 0.5 })),
  ].map(({ path, ...rest }) => ({ url: SITE_URL + path, ...rest }));
}
