import { test } from 'node:test';
import assert from 'node:assert/strict';
import { events, isPast, upcomingEvents, pastEvents, dateParts, initials, avenues, avenueTeam, avenueEvents } from './club.js';

test('an event stays upcoming until midnight IST on its day', () => {
  const e = { date: '2026-12-14' };
  assert.equal(isPast(e, Date.parse('2026-12-14T23:00:00+05:30')), false);
  assert.equal(isPast(e, Date.parse('2026-12-15T00:00:01+05:30')), true);
});

test('upcoming and past split every event, upcoming soonest first', () => {
  const now = Date.parse('2026-12-22T12:00:00+05:30');
  const up = upcomingEvents(now), past = pastEvents(now);
  assert.equal(up.length + past.length, events.length);
  assert.deepEqual(up.map((e) => e.date), [...up.map((e) => e.date)].sort());
});

test('helpers', () => {
  assert.deepEqual(dateParts('2026-12-14'), { day: 14, month: 'Dec', year: 2026 });
  assert.equal(initials('Club Secretary'), 'CS');
});

test('every avenue is complete', () => {
  for (const a of avenues) {
    assert.ok(a.intro.length >= 2, a.slug);
    assert.equal(a.focusAreas.length, 3, a.slug);
    assert.ok(a.signature.length >= 1, a.slug);
    assert.ok(a.team.length >= 2, a.slug);
    assert.ok(typeof a.aim === 'string' && a.aim.length > 0, a.slug);
    assert.ok(avenueTeam(a).director, a.slug);
  }
});

test('avenue team names are unique', () => {
  for (const a of avenues) {
    const { director, members } = avenueTeam(a);
    const names = [director, ...members].map((m) => m.name);
    assert.equal(new Set(names).size, names.length, a.slug);
  }
});

test('avenueEvents splits an avenue\'s events', () => {
  const now = Date.parse('2026-12-22T12:00:00+05:30');
  const { upcoming, past } = avenueEvents(avenues.find((a) => a.slug === 'community-service'), now);
  assert.deepEqual(upcoming.map((e) => e.slug), ['winter-clothes-drive']);
  assert.equal(past[0].slug, 'blood-donation-drive');
});

test('an avenue with no events', () => {
  assert.deepEqual(avenueEvents(avenues.find((a) => a.slug === 'public-image')), { upcoming: [], past: [] });
});
