import { test } from 'node:test';
import assert from 'node:assert/strict';
import sitemap from '../app/sitemap.js';
import { SITE_URL, avenues, events, posts } from './club.js';

test('sitemap lists every page under SITE_URL', () => {
  const urls = sitemap().map((e) => e.url);
  for (const u of urls) assert.ok(u.startsWith(SITE_URL), u);
  for (const p of ['/avenues/community-service', '/events/club-assembly', '/blog/why-next-gen']) assert.ok(urls.includes(SITE_URL + p), p);
  assert.equal(urls.length, 17 + avenues.length + events.length + posts.length);
  assert.ok(!urls.some((u) => u.endsWith('/missing-page')));
});
