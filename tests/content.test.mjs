/* Guards for the content and privacy rules this site follows. */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const files = folder => readdirSync(folder, { withFileTypes: true }).flatMap(entry =>
  entry.isDirectory() ? files(join(folder, entry.name)) : [join(folder, entry.name)]);
const source = files('app').filter(file => /\.(tsx?|css)$/.test(file)).map(file => ({ file, text: readFileSync(file, 'utf8') }));
const data = readFileSync('app/data.ts', 'utf8');
const photos = readFileSync('app/content/photos.ts', 'utf8');

test('no em or en dashes in the site source', () => {
  for (const { file, text } of source) assert.doesNotMatch(text, /[\u2013\u2014]/, file);
});

test('the patent is described as an application, never as granted', () => {
  assert.match(data, /Published Patent Application/);
  for (const { file, text } of source) assert.doesNotMatch(text, /granted patent|patent granted/i, file);
});

test('no phone number appears in the source', () => {
  for (const { file, text } of source) assert.doesNotMatch(text, /(?:\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/, file);
});

test('public photographs carry no EXIF block', () => {
  const images = files('public').filter(file => /(portrait|journey)/.test(file) && /\.(jpe?g|webp)$/.test(file));
  assert.ok(images.length > 0);
  for (const file of images) assert.equal(readFileSync(file).includes('Exif\0\0'), false, file);
});

test('every journey photo file exists and states its permission', () => {
  const entries = [...photos.matchAll(/src: '(\/journey\/[^']+)'/g)].map(match => match[1]);
  for (const src of entries) assert.ok(readFileSync(join('public', src)).length > 0, src);
  assert.match(photos, /permission === 'approved'/);
});

test('achievements the owner has disowned stay off the site', () => {
  // Names of the two events, and the counts that only made sense with them included.
  const disowned = /ensylon|ai\s?ops hackathon|idea\s?hack|research conclave|two 2nd|3rd place|third place|second runner|(?:4|four) (?:hackathon )?(?:podiums|placings)/i;
  const text = [...files('app'), ...files('public'), ...files('docs'), 'README.md']
    .filter(file => /\.(tsx?|css|json|md|txt|svg|xml)$/.test(file));
  for (const file of text) assert.doesNotMatch(readFileSync(file, 'utf8'), disowned, file);
});
