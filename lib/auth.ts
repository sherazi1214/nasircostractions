import crypto from 'crypto';
import { cookies } from 'next/headers';

const EMAIL = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
const PASS = process.env.ADMIN_PASSWORD ?? '';
const SECRET = process.env.ADMIN_SECRET ?? '';
const NAME = 'nh_admin';

export const adminConfigured = () => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(EMAIL) && !EMAIL.startsWith('yourname@') && PASS.length >= 8 && SECRET.length >= 16;
export const adminEmail = () => EMAIL;

const digest = (s: string) => crypto.createHash('sha256').update(s).digest();
const same = (a: string, b: string) => crypto.timingSafeEqual(digest(a), digest(b));
const sign = (v: string) => crypto.createHmac('sha256', SECRET).update(v).digest('hex');

export function checkLogin(email: string, password: string) {
  if (!adminConfigured()) return false;
  const a = same(email.trim().toLowerCase(), EMAIL), b = same(password, PASS);
  return a && b;
}
export async function setSession() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12);
  (await cookies()).set(NAME, `${exp}.${sign(exp)}`, { httpOnly: true, sameSite: 'strict', path: '/', maxAge: 60 * 60 * 12, secure: process.env.NODE_ENV === 'production' });
}
export async function clearSession() { (await cookies()).delete(NAME); }
export async function isAdmin() {
  if (!adminConfigured()) return false;
  const v = (await cookies()).get(NAME)?.value; if (!v) return false;
  const [exp, sig] = v.split('.'); if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sign(exp)), b = Buffer.from(sig); return a.length === b.length && crypto.timingSafeEqual(a, b);
}
