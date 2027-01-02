import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { dist, publicFiles, readRegular } from './files.mjs';

const files = publicFiles();
assert.deepEqual(readdirSync(dist).sort(), files.map(({ name }) => name).sort(),
  'dist/ contains missing or unexpected files. Run npm run build.');
for (const { name, bytes } of files) {
  assert.deepEqual(readRegular(join(dist, name)).equals(bytes), true, 'Unexpected output: ' + name);
}
console.log('Public artifact matches the scanned allowlist.');
