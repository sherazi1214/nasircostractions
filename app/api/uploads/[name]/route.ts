import { NextResponse } from 'next/server';
import { IMG_RE, getImage, imageSrc } from '@/lib/storage';
import { supabaseConfigured } from '@/lib/supabase';
export const runtime = 'nodejs';
const TYPES: Record<string, string> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', avif: 'image/avif' };
export async function GET(req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!IMG_RE.test(name)) return new Response('Not found', { status: 404 });
  // Supabase mode: old links just forward to the public CDN URL.
  if (supabaseConfigured()) return NextResponse.redirect(imageSrc(name), 308);
  const buf = await getImage(name).catch(() => null);
  if (!buf) return new Response('Not found', { status: 404 });
  return new Response(new Uint8Array(buf), { headers: { 'Content-Type': TYPES[name.split('.').pop()!], 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=31536000, immutable' } });
}
