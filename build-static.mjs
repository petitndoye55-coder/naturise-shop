// Copie le site statique (fichiers à la racine) dans dist/client pour Cloudflare Pages.
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';

const out = 'dist/client';
const keep = /\.(html|css|js|jpe?g|png|svg|webp|ico|txt|xml)$/i;
const skip = new Set(['build-static.mjs', 'app.js']);

rmSync('dist', { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const file of readdirSync('.')) {
  if (keep.test(file) && !skip.has(file)) cpSync(file, `${out}/${file}`);
}
cpSync('img', `${out}/img`, { recursive: true });
console.log(`Site statique copié dans ${out}`);
