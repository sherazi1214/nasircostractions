import { NextResponse } from 'next/server';
import { adminConfigured, adminEmail, checkLogin, clearSession, isAdmin, setSession } from '@/lib/auth';

const tries = new Map<string, { n: number; t: number }>();
const WINDOW = 15 * 60 * 1000, MAX = 5;
const ip = (req: Request) => req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';

export async function GET() {
  const ok = await isAdmin();
  return NextResponse.json({ ok, configured: adminConfigured(), email: ok ? adminEmail() : undefined });
}
export async function POST(req: Request) {
  if (!adminConfigured()) return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  const k = ip(req), now = Date.now(), r = tries.get(k);
  if (r && now - r.t < WINDOW && r.n >= MAX) return NextResponse.json({ ok: false, error: 'locked' }, { status: 429 });
  const { email, password } = await req.json().catch(() => ({}));
  if (!checkLogin(String(email ?? ''), String(password ?? ''))) {
    tries.set(k, { n: r && now - r.t < WINDOW ? r.n + 1 : 1, t: r && now - r.t < WINDOW ? r.t : now });
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 401 });
  }
  tries.delete(k); await setSession(); return NextResponse.json({ ok: true, email: adminEmail() });
}
export async function DELETE() { await clearSession(); return NextResponse.json({ ok: true }); }
