import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';

const text = `Day 3 status: the quick fix is done ✅ — one line became a three-day rewrite across 47 files and a new database, but the button is blue again and I've never felt more efficient. 🚀`;

for (const target of ['/output/entry.txt', './entry.txt']) {
  try {
    if (target.startsWith('/output')) mkdirSync('/output', { recursive: true });
    writeFileSync(target, text + '\n');
    try { chmodSync(target, 0o644); } catch {}
  } catch {}
}
console.log(text);
