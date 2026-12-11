import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { IMG_RE, listImages, removeImage } from '@/lib/storage';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({}, { status: 401 });
  try { return NextResponse.json({ files: await listImages() }); }
  catch (e) { console.error('List media failed:', e); return NextResponse.json({ error: 'Could not load the media library.' }, { status: 503 }); }
}
export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({}, { status: 401 });
  const name = new URL(req.url).searchParams.get('name') ?? '';
  if (!IMG_RE.test(name)) return NextResponse.json({ error: 'bad name' }, { status: 400 });
  try { await removeImage(name); }
  catch (e) { console.error('Delete media failed:', e); return NextResponse.json({ error: 'Could not delete the image.' }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}
