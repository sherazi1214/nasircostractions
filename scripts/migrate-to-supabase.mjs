// Usage:  npm run migrate:supabase
// 1) Checks that Supabase is set up correctly (tables + bucket exist).
// 2) Copies existing local data (data/site.json and data/uploads/*) into Supabase.
// Safe to run more than once. Nothing is deleted locally.
import { createClient } from '@supabase/supabase-js';
import { promises as fs } from 'fs';
import path from 'path';

try { process.loadEnvFile('.env.local'); } catch { /* env may already be set */ }

const url = (process.env.SUPABASE_URL ?? '').trim();
const key = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim();
if (!url || !key || url.includes('your-project')) {
  console.error('\n✗ SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are missing in .env.local\n  (See README: "Database + image storage (Supabase)")');
  process.exit(1);
}
const sb = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
const BUCKET = 'uploads';
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', avif: 'image/avif' };
const fail = (msg) => { console.error('\n✗ ' + msg + '\n'); process.exit(1); };

// --- Check setup
const t1 = await sb.from('site_content').select('id', { head: true, count: 'exact' });
if (t1.error) fail(`Table "site_content" not found or key is wrong: ${t1.error.message}\n  → Run supabase/schema.sql in the Supabase SQL Editor first, and check your service_role key.`);
const t2 = await sb.from('contact_messages').select('id', { head: true, count: 'exact' });
if (t2.error) fail(`Table "contact_messages" not found: ${t2.error.message}\n  → Run supabase/schema.sql in the Supabase SQL Editor.`);
const b = await sb.storage.getBucket(BUCKET);
if (b.error) fail(`Storage bucket "${BUCKET}" not found: ${b.error.message}\n  → Run supabase/schema.sql in the Supabase SQL Editor.`);
console.log('✓ Supabase connection OK (tables + storage bucket found)');

const dataDir = path.join(process.cwd(), 'data');

// --- Migrate uploads
let up = 0, skip = 0;
try {
  const names = (await fs.readdir(path.join(dataDir, 'uploads'))).filter((n) => /\.(jpg|png|webp|gif|avif)$/.test(n));
  for (const name of names) {
    const buf = await fs.readFile(path.join(dataDir, 'uploads', name));
    const { error } = await sb.storage.from(BUCKET).upload(name, buf, { contentType: TYPES[name.split('.').pop()], cacheControl: '31536000', upsert: false });
    if (!error) up++;
    else if (/exists|duplicate/i.test(error.message)) skip++;
    else fail(`Could not upload ${name}: ${error.message}`);
  }
  console.log(`✓ Images: ${up} uploaded, ${skip} already there`);
} catch (e) {
  if (e.code === 'ENOENT') console.log('• No data/uploads folder, no images to copy');
  else fail('Could not read data/uploads: ' + e.message);
}
// --- Migrate site.json
try {
  const publicBase = `${url.replace(/\/+$/, '')}/storage/v1/object/public/${BUCKET}/`;
  // Old local image paths become public Supabase URLs
  const json = JSON.parse((await fs.readFile(path.join(dataDir, 'site.json'), 'utf8')).replaceAll('/api/uploads/', publicBase));
  const existing = await sb.from('site_content').select('id').eq('id', 'main').maybeSingle();
  if (existing.data && !process.argv.includes('--force')) {
    console.log('• site_content already has data in Supabase, skipped (use --force to overwrite with data/site.json)');
  } else {
    const { error } = await sb.from('site_content').upsert({ id: 'main', data: json, updated_at: new Date().toISOString() });
    if (error) fail('Could not save site.json: ' + error.message);
    console.log('✓ Website content (data/site.json) copied to Supabase');
  }
} catch (e) {
  if (e.code === 'ENOENT') console.log('• No data/site.json found, nothing to copy (the website will use its defaults until you save from /admin)');
  else fail('Could not read data/site.json: ' + e.message);
}

console.log('\nDone. Restart the website and open /admin to confirm everything is there.\n');
