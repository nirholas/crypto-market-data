// Cloudflare Pages only falls back to index.html for unknown paths when the build has no 404.html.
// The build ships a real 404.html, so the one client-side route besides "/" (/markets) needs its own file.
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('dist/markets', { recursive: true });
copyFileSync('dist/index.html', 'dist/markets/index.html');
