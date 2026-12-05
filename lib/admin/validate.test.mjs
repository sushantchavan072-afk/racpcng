import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanEvents, cleanTeam } from './validate.js';
import events from '../../data/content/events.json' with { type: 'json' };
import team from '../../data/content/team.json' with { type: 'json' };

test('the club’s own events and team pass the admin checks unchanged', () => {
  assert.deepEqual(cleanEvents(events).map((e) => e.link), events.map((e) => e.link));
  assert.equal(cleanTeam(team).coreMembers.length, team.coreMembers.length);
});

test('event links must be https', () => {
  const e = { ...events[0], link: 'javascript:alert(1)' };
  assert.throws(() => cleanEvents([e]), /https/);
});
