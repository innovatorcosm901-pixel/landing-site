import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'https://cxd.lashnbrow.club';
const TOKEN = 'ed174489661c418cb920';
const OUT = path.join(HERE, 'bronsun-images');

function arg(name, dflt) {
  const i = process.argv.indexOf('--' + name);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : dflt;
}
const shardSpec = arg('shard', '0/1');            // e.g. 1/4
const concurrency = parseInt(arg('concurrency', '4'), 10);
const [shardIdx, shardCount] = shardSpec.split('/').map(Number);
const label = `shard${shardIdx + 1}/${shardCount}`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const enc = (p) => encodeURIComponent(p);

async function listFiles() {
  const url = `${BASE}/api/v2.1/share-links/${TOKEN}/dirents/?path=${enc('/images/')}`;
  for (let a = 1; a <= 6; a++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      return j.dirent_list.filter((d) => !d.is_dir).sort((a, b) => a.file_path.localeCompare(b.file_path));
    } catch (e) {
      if (a === 6) throw e;
      await sleep(1000 * a);
    }
  }
}

async function downloadOne(f) {
  const safe = f.file_name.replace(/[<>:"/\\|?*]/g, '_').trim();
  const dest = path.join(OUT, safe);
  const want = Number(f.size);

  try {
    const st = await fsp.stat(dest);
    if (st.size === want) return { name: safe, status: 'skip' };
  } catch {}

  const url = `${BASE}/d/${TOKEN}/files/?p=${enc(f.file_path)}&dl=1`;
  let lastErr = '';
  for (let attempt = 1; attempt <= 6; attempt++) {
    const tmp = dest + '.part';
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(300000),
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(tmp));
      const got = (await fsp.stat(tmp)).size;
      if (got !== want) throw new Error(`size ${got} != ${want}`);
      await fsp.rename(tmp, dest);
      return { name: safe, status: 'ok', bytes: got };
    } catch (e) {
      lastErr = String(e && e.message ? e.message : e);
      try { await fsp.unlink(tmp); } catch {}
      if (attempt < 6) await sleep(Math.min(30000, 1000 * 2 ** (attempt - 1)));
    }
  }
  return { name: safe, status: 'fail', err: lastErr };
}

const files = await listFiles();
const mine = files.filter((_, i) => i % shardCount === shardIdx);
console.log(`[${label}] total=${files.length} mine=${mine.length} concurrency=${concurrency}`);

await fsp.mkdir(OUT, { recursive: true });

let idx = 0, ok = 0, skip = 0, fail = 0;
const failures = [];
const t0 = Date.now();

async function worker() {
  while (true) {
    const i = idx++;
    if (i >= mine.length) return;
    const f = mine[i];
    const r = await downloadOne(f);
    if (r.status === 'ok') { ok++; console.log(`[${label}] ok ${ok + skip}/${mine.length} ${r.name} (${(r.bytes / 1048576).toFixed(2)} MB)`); }
    else if (r.status === 'skip') { skip++; console.log(`[${label}] skip ${r.name}`); }
    else { fail++; failures.push(`${r.name}: ${r.err}`); console.log(`[${label}] FAIL ${r.name}: ${r.err}`); }
  }
}

await Promise.all(Array.from({ length: Math.max(1, concurrency) }, () => worker()));
const secs = ((Date.now() - t0) / 1000).toFixed(0);
console.log(`[${label}] DONE ok=${ok} skip=${skip} fail=${fail} in ${secs}s`);
if (failures.length) {
  console.log(`[${label}] FAILURES:`);
  failures.forEach((f) => console.log(`[${label}]   ${f}`));
}
