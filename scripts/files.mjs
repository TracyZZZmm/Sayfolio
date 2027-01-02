import { lstatSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const dist = join(root, 'dist');

// A public build can only read these reviewed files.
export const sources = [
  'public/index.html', 'public/.nojekyll',
  'assets/dashboard.css', 'assets/studio.css', 'assets/mic.svg',
  'content/bank.js', 'content/curriculum.js', 'content/drills.js', 'content/more.js',
  'src/app.js', 'src/chaos.js', 'src/dashboard.js', 'src/grammar.js',
  'src/lab.js', 'src/lang.js', 'src/onboard.js', 'src/studio.js',
];

export function readRegular(path) {
  if (!lstatSync(path).isFile()) throw new Error('Expected regular file: ' + path);
  return readFileSync(path);
}

const sensitive = [
  ['personal contact', /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['credential token', /\b(?:sk-[\w-]{20,}|gh[pousr]_[a-z\d]{20,}|github_pat_[\w]{20,}|AKIA[A-Z\d]{16})\b/],
  ['credential assignment', /\b(?:api[_-]?key|client[_-]?secret|access[_-]?token|password)['"]?\s*[:=]\s*['"][^'"]{8,}['"]/i],
];

export function assertPublic(name, bytes) {
  for (const [label, pattern] of sensitive) {
    if (pattern.test(bytes.toString('utf8'))) throw new Error(name + ': ' + label);
  }
}

export function publicFiles() {
  return sources.map(source => {
    const [directory, name] = source.split('/');
    const sourceDirectory = join(root, directory);
    if (!lstatSync(sourceDirectory).isDirectory()) throw new Error('Invalid source directory: ' + directory);
    const bytes = readRegular(join(root, source));
    assertPublic(source, bytes);
    return { name, bytes };
  });
}
