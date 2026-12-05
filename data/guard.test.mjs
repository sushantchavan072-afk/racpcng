import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const read = (f) => fs.readFileSync(f, 'utf8');
const sources = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? sources(p) : /\.jsx?$/.test(d.name) ? [p] : [];
});
const css = read('app/globals.css');

test('no liquid glass', () => {
  assert.doesNotMatch(css, /backdrop-filter/);
  assert.doesNotMatch(css, /\.glass\b/);
  for (const f of [...sources('app'), ...sources('components')]) assert.doesNotMatch(read(f), /glass/i, f);
});

test('no italic type', () => {
  assert.doesNotMatch(css, /italic/i);
  assert.doesNotMatch(css, /Cormorant/);
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.dependencies['@fontsource/cormorant-garamond'], undefined);
  assert.doesNotMatch(read('app/layout.jsx'), /cormorant/i);
});

test('join only on home', () => {
  for (const f of sources('app')) if (f !== path.join('app', 'page.jsx')) assert.doesNotMatch(read(f), /<JoinBand/, f);
  assert.match(read('app/page.jsx'), /<JoinBand/);
  assert.doesNotMatch(read('components/header.jsx'), /header__join|JoinFaces/);
});
