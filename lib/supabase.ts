import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const BUCKET = 'uploads';

// Forgiving env parsing: strips spaces, quotes and line breaks that are often pasted by mistake,
// and keeps only the origin of the URL (so ".../rest/v1/" or a trailing slash still works).
const tidy = (v?: string) => (v ?? '').replace(/[\r\n]/g, '').trim().replace(/^["']+|["']+$/g, '').trim();
const URL_ = (() => { const raw = tidy(process.env.SUPABASE_URL); try { return new URL(raw).origin; } catch { return raw; } })();
// Server-only secret key (service_role). NEVER prefix with NEXT_PUBLIC_.
const KEY = tidy(process.env.SUPABASE_SERVICE_ROLE_KEY);

export const supabaseConfigured = () => /^https?:\/\/.+/.test(URL_) && KEY.length > 20 && !URL_.includes('your-project');

// Public base URL of the (public) images bucket, e.g. https://xxxx.supabase.co/storage/v1/object/public/uploads/
export const publicBase = () => `${URL_.replace(/\/+$/, '')}/storage/v1/object/public/${BUCKET}/`;

let client: SupabaseClient | null = null;
export function sb(): SupabaseClient {
  if (!supabaseConfigured()) throw new Error('Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).');
  return (client ??= createClient(URL_, KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    // Always read fresh data (never use Next's fetch cache for the database)
    global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }) }
  }));
}

/** Turns a raw Supabase/network error into a plain-English fix for the admin panel (admin-only, no secrets). */
export function explainSupabaseError(e: unknown): { hint: string; detail: string } {
  const detail = (e instanceof Error ? e.message : String(e)).slice(0, 300);
  const m = detail.toLowerCase();
  let hint = 'Check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your hosting Environment Variables, then Redeploy.';
  if (!supabaseConfigured()) hint = 'Supabase is not configured on this server. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel -> Settings -> Environment Variables, then Redeploy.';
  else if (/pgrst205|42p01|could not find the table|does not exist|schema cache/.test(m)) hint = 'The database tables are missing. Open Supabase -> SQL Editor, paste the whole file supabase/schema.sql and click Run. Then press "Try again".';
  else if (/row-level security|42501|permission denied/.test(m)) hint = 'You probably used the anon/public key. Use the service_role (secret) key from Supabase -> Project Settings -> API, update it in Vercel, then Redeploy.';
  else if (/invalid api key|jwt|apikey|unauthorized|401/.test(m)) hint = 'The Supabase key is wrong. Copy the service_role (secret) key from Supabase -> Project Settings -> API, update SUPABASE_SERVICE_ROLE_KEY in Vercel, then Redeploy.';
  else if (/fetch failed|enotfound|econnrefused|invalid url|getaddrinfo|network/.test(m)) hint = 'The server cannot reach Supabase. SUPABASE_URL must look like https://xxxxxxxx.supabase.co (the Project URL). Also check the project is not paused.';
  return { hint, detail };
}
