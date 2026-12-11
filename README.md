# Nasir Hayat Construction Co. — Next.js Website

## Run locally
1. Install Node.js 20.9+.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Build for production
Run `npm run build`, then `npm start`.

## Hero carousel
The hero automatically changes every 4 seconds. Each slide animates its heading and paragraph; users can also switch slides using the small progress bars at the bottom-left.

## Before publishing
- Replace illustrative project photos with real, approved company project images.
- Confirm the company's official phone, WhatsApp, email, address, service list and project details.
- Update the WhatsApp URL in `app/page.tsx` from `https://wa.me/` to the verified business number in international format (digits only).
- The enquiry form currently opens the visitor's email app via `mailto:`. Connect a secure server-side form/API before production if you want enquiries stored or emailed automatically.

## Updates in this version
- Content now comes from the company profile: `lib/content.ts` (edit text, phone, projects here).
- Real project photos in `public/images/projects`, logo in `public/images/logo*.png`.
- Site has 6 pages: Home, About, Services, Projects, Gallery, Contact (folders in `app/`).
- Contact form opens WhatsApp with the message ready; set `NEXT_PUBLIC_SITE_URL` to your domain before deploying.
- Run `npm install` then `npm run dev`.

## Design upgrade (v2)
- New type system: Archivo (headings) + Instrument Sans (body) via `@fontsource-variable`. Run `npm install` to fetch them.
- Brand navy/orange kept; blueprint-grid motif, ruled service schedule, work-order list on Projects, flat stats strip.
- Hero: progress-bar slide tabs (labels come from `slides[].label` in `lib/content.ts`).
- Motion is limited to the hero and user actions (scroll-reveal animations removed).

## Admin panel + Portfolio (v4)
**Setup**
1. Open `.env.local` and set `ADMIN_EMAIL` to your Gmail address (the placeholder `yourname@gmail.com` blocks login until you change it).
2. `ADMIN_PASSWORD` (8+ characters) and `ADMIN_SECRET` (16+ characters, long random text) are already generated; change them if you like. See `.env.example` for reference.
3. Run `npm install`, then `npm run dev`, and open `http://localhost:3000/admin`.
4. Restart the server after changing any env value.

**Login:** Gmail + password. 5 wrong attempts lock the login for 15 minutes. A session lasts 12 hours.

**Admin features:** Dashboard, company info, hero slides, gallery (drag-and-drop multi-upload and reorder), projects, services, banner image for every page, home/about photos, Portfolio, Media library (upload/delete), Live preview (desktop/mobile). Save with the button or Ctrl+S.

**Portfolio page:** `/portfolio`.

**Data:** `data/site.json` and `data/uploads/`. Keep backups of both. Without Supabase this runs on a Node server (VPS / `npm start`) and saving will not work on read-only hosting such as Vercel. With Supabase (see below) it works everywhere.

## Contact form -> Gmail (v5)
When a visitor submits the contact form, their message (name, phone, service, details) is emailed straight to your Gmail inbox. WhatsApp is now just an optional link below the form.

**Setup (about 5 minutes)**
1. Turn on **2-Step Verification** for your Gmail account: https://myaccount.google.com/security
2. Open https://myaccount.google.com/apppasswords, enter an app name (e.g. "Website") and click **Create**. You will get a 16-letter password.
3. Add this to `.env.local`:
   ```
   GMAIL_USER=yourname@gmail.com
   GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
   ```
   (Optional: set `CONTACT_TO=` if enquiries should go to a different email address.)
4. Run `npm install` (installs nodemailer), restart the server, and send a test message from `/contact`.

**Note:** On your hosting provider, add the same environment variables (Vercel / VPS settings). Spam protection: a hidden honeypot field and a rate limit (5 messages per 10 minutes per IP).


## Database + image storage (Supabase)
With Supabase connected, **all website content (text, projects, services, gallery, portfolio...) is saved in a Postgres database, and all uploaded pictures are saved in Supabase Storage.** Nothing depends on the server's disk, so it works on Vercel and survives redeploys. Contact-form enquiries are saved in a table too (and still emailed to Gmail).

**Setup (about 10 minutes)**
1. Create a free project at https://supabase.com (Dashboard -> New project). Pick a region close to your visitors (e.g. Mumbai or Singapore) and save the database password.
2. Open **SQL Editor -> New query**, paste the whole file `supabase/schema.sql`, click **Run**. This creates the tables and the public `uploads` image bucket.
3. Open **Project Settings -> API** and copy:
   - **Project URL**  ->  `SUPABASE_URL`
   - the **service_role** key (a.k.a. "secret" key)  ->  `SUPABASE_SERVICE_ROLE_KEY`
4. Put both in `.env.local`:
   ```
   SUPABASE_URL=https://xxxxxxxx.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```
   **Keep the service_role key secret.** It is used only on the server. Never add `NEXT_PUBLIC_` in front of it and never share it.
5. Run `npm install`, then (optional) `npm run migrate:supabase`. This checks the connection and copies any existing `data/site.json` and `data/uploads/*` into Supabase.
6. Restart the server, open `/admin`, change something, click Save. You can see it in Supabase under **Table Editor -> site_content**, and uploaded pictures under **Storage -> uploads**.

**Where to see things in Supabase**
- Website content: Table Editor -> `site_content` (one row, id = `main`, column `data`)
- Contact enquiries: Table Editor -> `contact_messages`
- Pictures: Storage -> `uploads`

**If Supabase is not configured**, the site falls back to local files (`data/site.json`, `data/uploads/`). That is fine for local development but will not persist on serverless hosting.

**Safety:** if the database is unreachable, the admin panel shows an error instead of loading default content, so you can never accidentally overwrite your real data with defaults.

## Deploy on Vercel
1. Push this project to a GitHub repository. `.env.local` is git-ignored, so your secrets are not uploaded.
2. On https://vercel.com: **Add New -> Project**, pick the repository (Framework: Next.js is detected automatically).
3. Before clicking Deploy, add these **Environment Variables**:

   | Name | Value |
   |---|---|
   | `SUPABASE_URL` | Supabase Project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase service_role key |
   | `ADMIN_EMAIL` | Gmail used to log in to /admin |
   | `ADMIN_PASSWORD` | Admin password (8+ characters) |
   | `ADMIN_SECRET` | Long random text (16+ characters) |
   | `GMAIL_USER` | Gmail that sends/receives contact enquiries |
   | `GMAIL_APP_PASSWORD` | Gmail App Password (16 letters) |
   | `NEXT_PUBLIC_SITE_URL` | Your domain, e.g. `https://yourdomain.com` (optional on vercel.app) |
   | `CONTACT_TO` | (optional) send enquiries to another email |

4. Click **Deploy**. After changing variables later, use **Deployments -> ... -> Redeploy**.
5. Optional: in Vercel **Settings -> Functions**, set the region close to your Supabase region for faster saves.
6. Test: log in at `/admin`, change something and Save, upload a picture, send a message from `/contact`.

**Pictures:** the browser uploads directly to Supabase Storage (up to 8MB each), so Vercel's 4.5MB request limit does not apply. Visitors load pictures from Supabase's CDN through Next.js image optimisation.

**Free-plan note:** a free Supabase project can be paused after a week without activity. If that happens, press **Restore** in the Supabase dashboard.
# nasircostractions
