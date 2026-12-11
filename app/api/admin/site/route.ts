import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdmin } from '@/lib/auth';
import { getSiteStrict, saveSite } from '@/lib/site';
import { explainSupabaseError } from '@/lib/supabase';
export const dynamic = 'force-dynamic';
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({}, { status: 401 });
  try { return NextResponse.json(await getSiteStrict()); }
  catch (e) {
    console.error('Load site failed:', e);
    return NextResponse.json({ error: 'Could not load data from the database.', ...explainSupabaseError(e) }, { status: 503 });
  }
}
export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({}, { status: 401 });
  try { await saveSite(await req.json()); }
  catch (e) {
    console.error('Save site failed:', e);
    return NextResponse.json({ error: 'Could not save to the database.', ...explainSupabaseError(e) }, { status: 500 });
  }
  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}
