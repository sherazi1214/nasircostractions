import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { isAdmin } from '@/lib/auth';
import { putImage, signUpload } from '@/lib/storage';
import { supabaseConfigured } from '@/lib/supabase';
export const runtime = 'nodejs';

const OK: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' };
const MAX = 8 * 1024 * 1024;
const newName = (ext: string) => `${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const TYPE_ERR = 'Only JPG, PNG, WEBP, GIF or AVIF images are allowed';
const SIZE_ERR = 'Image must be smaller than 8MB';

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({}, { status: 401 });

  // A) JSON {type,size}: hand back a direct-to-Supabase upload link (no host size limit).
  if ((req.headers.get('content-type') ?? '').includes('application/json')) {
    const { type, size } = await req.json().catch(() => ({} as any));
    if (!OK[type]) return bad(TYPE_ERR);
    if (!(size > 0) || size > MAX) return bad(SIZE_ERR);
    if (!supabaseConfigured()) return NextResponse.json({ mode: 'server' });
    try { return NextResponse.json({ mode: 'direct', ...(await signUpload(newName(OK[type]))) }); }
    catch (e) { console.error('Sign upload failed:', e); return bad('Upload failed. Check the Supabase settings.', 500); }
  }

  // B) Multipart file: upload through the server (local development, or fallback when direct upload is blocked).
  const f = (await req.formData()).get('file');
  if (!(f instanceof File) || !OK[f.type]) return bad(TYPE_ERR);
  if (f.size > MAX) return bad(SIZE_ERR);
  try { return NextResponse.json({ src: await putImage(newName(OK[f.type]), Buffer.from(await f.arrayBuffer()), f.type) }); }
  catch (e) { console.error('Upload failed:', e); return bad('Upload failed. Check the Supabase settings.', 500); }
}
