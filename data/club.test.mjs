import { test } from 'node:test';
import assert from 'node:assert/strict';
import { events, isPast, upcomingEvents, pastEvents, dateParts, initials } from './club.js';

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
