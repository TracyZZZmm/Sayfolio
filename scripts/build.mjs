import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { dist, publicFiles } from './files.mjs';

const files = publicFiles();
const names = new Set(files.map(({ name }) => name));
if (names.size !== files.length) throw new Error('Duplicate public output path');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
for (const { name, bytes } of files) writeFileSync(join(dist, name), bytes);
console.log('Built ' + files.length + ' public files in dist/');
