import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('player.json', root), 'utf8'));
assert.equal(manifest.schema, 1);
assert.ok(manifest.files[manifest.entry] && manifest.files['works/hanabi/classic.html']);
for (const [path, expected] of Object.entries(manifest.files)) {
  assert.match(path, /^works\/hanabi\/(?:[\w-]+\/)*[\w.-]+$/);
  const bytes = await readFile(new URL(path, root));
  assert.equal(bytes.length, expected.bytes, path);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), expected.sha256, path);
}
console.log(Object.keys(manifest.files).length + ' runtime files verified.');
