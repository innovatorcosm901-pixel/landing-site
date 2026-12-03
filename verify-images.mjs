import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'bronsun-images');
const BASE = 'https://cxd.lashnbrow.club';
const TOKEN = 'ed174489661c418cb920';

const res = await fetch(`${BASE}/api/v2.1/share-links/${TOKEN}/dirents/?path=${encodeURIComponent('/images/')}`, {
  signal: AbortSignal.timeout(60000),
});
const list = (await res.json()).dirent_list.filter((d) => !d.is_dir);

let ok = 0;
const problems = [];
for (const f of list) {
  const safe = f.file_name.replace(/[<>:"/\\|?*]/g, '_').trim();
  const p = path.join(OUT, safe);
  try {
    const st = await fsp.stat(p);
    if (st.size === Number(f.size)) { ok++; continue; }
    problems.push(`${safe}: size ${st.size} != ${f.size}`);
  } catch {
    problems.push(`${safe}: MISSING`);
  }
}
console.log(`API files: ${list.length} | verified OK: ${ok} | problems: ${problems.length}`);
problems.forEach((p) => console.log('  ' + p));

const stray = fs.existsSync(OUT)
  ? fs.readdirSync(OUT).filter((n) => n.endsWith('.part'))
  : [];
if (stray.length) console.log('part leftovers: ' + stray.length);

if (problems.length === 0) console.log('ALL_GOOD');
