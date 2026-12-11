import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { sb, supabaseConfigured } from '@/lib/supabase';

export const runtime = 'nodejs';

// Simple per-IP rate limit: 5 messages / 10 minutes
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000, MAX = 5;
const ip = (req: Request) => req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export async function POST(req: Request) {
  const user = (process.env.GMAIL_USER ?? '').trim();
  const pass = (process.env.GMAIL_APP_PASSWORD ?? '').replace(/\s/g, '');
  const to = (process.env.CONTACT_TO ?? user).trim();
  const mailOn = !!user && !!pass && !user.startsWith('yourname@');
  const dbOn = supabaseConfigured();
  if (!mailOn && !dbOn) return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });

  const k = ip(req), now = Date.now();
  const recent = (hits.get(k) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });

  // Honeypot: bots fill this hidden field. Pretend success, send nothing.
  if (body.website) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 30);
  const service = clean(body.service, 120);
  const details = String(body.details ?? '').trim().slice(0, 3000);
  if (name.length < 2 || phone.replace(/\D/g, '').length < 7) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  recent.push(now); hits.set(k, recent);

  let saved = false, mailed = false;

  // 1) Save to the database first, so the enquiry is never lost even if email fails.
  if (dbOn) {
    const { error } = await sb().from('contact_messages').insert({ name, phone, service, details });
    if (error) console.error('Saving contact message failed:', error.message); else saved = true;
  }

  // 2) Email it to Gmail.
  if (mailOn) {
    const transporter = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass } });
    const text = `New website enquiry\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\n\nDetails:\n${details || '—'}\n`;
    const html = `<div style="font-family:Arial,sans-serif;max-width:560px">
    <h2 style="margin:0 0 12px;color:#0b1f3f">New website enquiry</h2>
    <table style="border-collapse:collapse;width:100%">
      <tr><td style="padding:8px;border:1px solid #e3e7ee;width:120px"><b>Name</b></td><td style="padding:8px;border:1px solid #e3e7ee">${esc(name)}</td></tr>
      <tr><td style="padding:8px;border:1px solid #e3e7ee"><b>Phone</b></td><td style="padding:8px;border:1px solid #e3e7ee"><a href="tel:${esc(phone)}">${esc(phone)}</a></td></tr>
      <tr><td style="padding:8px;border:1px solid #e3e7ee"><b>Service</b></td><td style="padding:8px;border:1px solid #e3e7ee">${esc(service)}</td></tr>
      <tr><td style="padding:8px;border:1px solid #e3e7ee;vertical-align:top"><b>Details</b></td><td style="padding:8px;border:1px solid #e3e7ee;white-space:pre-wrap">${esc(details) || '—'}</td></tr>
    </table></div>`;
    try {
      await transporter.sendMail({ from: `"Website Enquiry" <${user}>`, to, subject: `New enquiry: ${name} — ${service}`, text, html });
      mailed = true;
    } catch (e) { console.error('Contact mail failed:', e); }
  }

  // Success if at least one of the two worked.
  if (saved || mailed) return NextResponse.json({ ok: true });
  return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
}
