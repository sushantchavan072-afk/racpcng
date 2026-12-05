import { SITE_URL, avenues, events, posts } from '../data/club.js';

const STATIC = ['', '/about', '/teams', '/avenues', '/events', '/blog', '/gallery', '/reviews', '/sponsorship', '/contact', '/join',
  '/bod-application', '/faqs', '/district-3131', '/rotary-information', '/privacy-policy', '/terms-and-conditions'];

export default function sitemap() {
  return [
    ...STATIC,
    ...avenues.map((a) => `/avenues/${a.slug}`),
    ...events.map((e) => `/events/${e.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ].map((path) => ({ url: SITE_URL + path }));
}
