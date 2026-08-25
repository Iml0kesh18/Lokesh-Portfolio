import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const indexFile = resolve(root, 'dist/index.html');
const notFoundFile = resolve(root, 'dist/404.html');

if (!existsSync(indexFile)) {
  throw new Error('dist/index.html was not generated.');
}

copyFileSync(indexFile, notFoundFile);
console.log('Created dist/404.html for GitHub Pages SPA routing.');
