import { test } from 'node:test';
import assert from 'node:assert/strict';
import { imageExists } from './images.js';

test('imageExists finds files under public/images only', () => {
  assert.equal(imageExists('logos/rotaract-district-3131.png'), true);
  assert.equal(imageExists('hero.jpg'), false);
  assert.equal(imageExists('../package.json'), false);
  assert.equal(imageExists('/etc/passwd'), false);
  assert.equal(imageExists(''), false);
});
