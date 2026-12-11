import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { BUCKET, publicBase, sb, supabaseConfigured } from './supabase';
import { UPLOAD_DIR } from './site';

// Images live in Supabase Storage when configured, otherwise in data/uploads (local development).
export const IMG_RE = /^[\w-]+\.(jpg|png|webp|gif|avif)$/;
export type MediaFile = { name: string; src: string; size: number; mtime: number };
// Supabase: images are public files served from Supabase's CDN. Local dev: served by /api/uploads/<name>.
export const imageSrc = (name: string) => (supabaseConfigured() ? publicBase() + name : `/api/uploads/${name}`);
const src = imageSrc;

// Direct browser -> Supabase upload (skips the host's request-size limit, e.g. 4.5MB on Vercel).
export async function signUpload(name: string) {
  const { data, error } = await sb().storage.from(BUCKET).createSignedUploadUrl(name);
  if (error || !data) throw new Error(error?.message ?? 'Could not create upload link');
  return { signedUrl: data.signedUrl, src: src(name) };
}

export async function putImage(name: string, buf: Buffer, contentType: string) {
  if (supabaseConfigured()) {
    const { error } = await sb().storage.from(BUCKET).upload(name, buf, { contentType, cacheControl: '31536000', upsert: false });
    if (error) throw new Error(error.message);
  } else {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, name), buf);
  }
  return src(name);
}

export async function listImages(): Promise<MediaFile[]> {
  if (supabaseConfigured()) {
    const { data, error } = await sb().storage.from(BUCKET).list('', { limit: 1000, sortBy: { column: 'created_at', order: 'desc' } });
    if (error) throw new Error(error.message);
    return (data ?? [])
      .filter((o) => IMG_RE.test(o.name))
      .map((o) => ({ name: o.name, src: src(o.name), size: Number(o.metadata?.size ?? 0), mtime: Date.parse(o.created_at ?? o.updated_at ?? '') || 0 }));
  }
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const names = (await fs.readdir(UPLOAD_DIR)).filter((n) => IMG_RE.test(n));
  const files = await Promise.all(names.map(async (name) => { const s = await fs.stat(path.join(UPLOAD_DIR, name)); return { name, src: src(name), size: s.size, mtime: s.mtimeMs }; }));
  return files.sort((a, b) => b.mtime - a.mtime);
}

export async function removeImage(name: string) {
  if (supabaseConfigured()) {
    const { error } = await sb().storage.from(BUCKET).remove([name]);
    if (error) throw new Error(error.message);
  } else {
    await fs.rm(path.join(UPLOAD_DIR, name), { force: true });
  }
}

export async function getImage(name: string): Promise<Buffer | null> {
  if (supabaseConfigured()) {
    const { data, error } = await sb().storage.from(BUCKET).download(name);
    if (error || !data) return null;
    return Buffer.from(await data.arrayBuffer());
  }
  try { return await fs.readFile(path.join(UPLOAD_DIR, name)); } catch { return null; }
}
