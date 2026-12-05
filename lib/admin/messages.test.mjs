import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanMessage } from './messages.js';

test('cleanMessage keeps a real message and tidies it', () => {
  const m = cleanMessage({ form: ' Website enquiry ', fields: [['Name', '  Asha  '], ['Message', 'Hi\r\n\n\n\nthere']] });
  assert.deepEqual(m, { form: 'Website enquiry', fields: [['Name', 'Asha'], ['Message', 'Hi\n\nthere']] });
});

test('cleanMessage refuses what is not a message', () => {
  assert.equal(cleanMessage(null), null);
  assert.equal(cleanMessage({ form: 'X', fields: [] }), null);
  assert.equal(cleanMessage({ form: '', fields: [['Name', 'A']] }), null);
  assert.equal(cleanMessage({ form: 'X', fields: [['Name', '']] }), null); // all empty
  assert.equal(cleanMessage({ form: 'X', fields: ['Name'] }), null);
  assert.equal(cleanMessage({ form: 'X', fields: Array(13).fill(['A', 'b']) }), null);
});

test('cleanMessage caps long text', () => {
  const m = cleanMessage({ form: 'X', fields: [['Message', 'a'.repeat(5000)]] });
  assert.equal(m.fields[0][1].length, 2000);
});
