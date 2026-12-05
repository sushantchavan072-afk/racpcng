import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isSpam, HONEYPOT } from './forms.js';

test('honeypot flags only filled-in bot fields', () => {
  assert.equal(HONEYPOT, 'company_website');
  assert.equal(isSpam({ company_website: '' }), false);
  assert.equal(isSpam({ company_website: '   ' }), false);
  assert.equal(isSpam({ company_website: 'http://x' }), true);
  assert.equal(isSpam({ name: 'A' }), false);
});
