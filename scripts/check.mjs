import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { root, sources } from './files.mjs';

const files = sources.filter(file => file.endsWith('.js'));
for (const directory of ['scripts', 'tests']) {
  for (const name of readdirSync(join(root, directory))) {
    if (/\.[cm]?js$/.test(name)) files.push(join(directory, name));
  }
}
for (const file of files) {
  execFileSync(process.execPath, ['--check', join(root, file)], { stdio: 'inherit' });
}
console.log('Syntax checked ' + files.length + ' scripts.');
