import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';

const release = process.env.RELEASE_ID ?? 'local';
mkdirSync('dist', { recursive: true });
copyFileSync('site/index.html', 'dist/index.html');
writeFileSync('dist/version.txt', release + '\n', 'utf8');