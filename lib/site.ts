import 'server-only';
import { cache } from 'react';
import { promises as fs } from 'fs';
import path from 'path';
import * as C from './content';
import { publicBase, sb, supabaseConfigured } from './supabase';

export const DATA_DIR = path.join(process.cwd(), 'data');
export const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const FILE = path.join(DATA_DIR, 'site.json');

export type PortfolioWork = { image: string; w: number; h: number; title: string; category: string; desc: string };

export const defaultPortfolio = {
  name: 'Nasir Hayat',
  role: 'Chief Executive Officer · Civil & Finishing Contractor',
  photo: '/images/hero-engineer.jpg',
  bio: 'Founder of Nasir Hayat Construction Co. (2017). PEC C4-licensed contractor delivering public-sector and private building, fit-out and infrastructure works across Pakistan.',
  skills: ['Project Management', 'Building Construction', 'Interior Fit-out', 'MEP Coordination', 'Structural Repair', 'Quality & Safety'],
  experience: [
    { year: '2017', title: 'Founded the company', text: 'Registered with PEC, FBR and PRA in Islamabad.' },
    { year: '2023', title: 'PTV work orders', text: 'Delivered four PTV projects worth PKR 722.9M at 100% completion.' }
  ],
  works: C.gallery.slice(0, 6).map((g) => ({ image: g.src, w: g.w, h: g.h, title: g.caption, category: 'Interiors', desc: '' })) as PortfolioWork[]
};

// Page banner images (empty = default look)
export const defaultBanners: Record<string, string> = { about: '', services: '', projects: '', gallery: '', contact: '' };

export const defaults = {
  company: C.company, nav: [...C.nav, { href: '/portfolio', label: 'Portfolio' }], slides: C.slides, stats: C.stats, aboutPoints: C.aboutPoints,
  ceoQuote: C.ceoQuote, services: C.services, capabilities: C.capabilities, projects: C.projects, projectsTotal: C.projectsTotal,
  gallery: C.gallery, sectors: C.sectors, credentials: C.credentials, qhse: C.qhse, process: C.process, serviceOptions: C.serviceOptions,
  aboutImages: [
    { src: '/images/projects/reception-lounge.jpg', w: 976, h: 1464, alt: 'Finished reception lounge' },
    { src: '/images/projects/map-wall.jpg', w: 996, h: 1442, alt: 'Feature wall with illuminated map' }
  ],
  banners: defaultBanners,
  portfolio: defaultPortfolio
};
export type Site = typeof defaults;

// Site content is stored in Supabase (table site_content, row id='main') when configured,
// otherwise in data/site.json (local development).
async function readSaved(): Promise<Partial<Site> | null> {
  if (supabaseConfigured()) {
    const { data, error } = await sb().from('site_content').select('data').eq('id', 'main').maybeSingle();
    if (error) throw new Error(`${error.code ?? ''} ${error.message}`.trim());
    return (data?.data as Partial<Site>) ?? null;
  }
  try { return JSON.parse(await fs.readFile(FILE, 'utf8')); } catch { return null; }
}

// With Supabase, images are served from its CDN. Old local paths (/api/uploads/x.jpg) are mapped to the public URL.
const withPublicImages = (s: Partial<Site>): Partial<Site> =>
  supabaseConfigured() ? JSON.parse(JSON.stringify(s).replaceAll('/api/uploads/', publicBase())) : s;

const merge = (saved: Partial<Site> | null): Site => {
  if (!saved) return defaults;
  const s = withPublicImages(saved);
  return { ...defaults, ...s, banners: { ...defaultBanners, ...(s.banners ?? {}) } } as Site;
};

// Public pages: never crash if the database is unreachable, fall back to defaults. (Deduped per request.)
export const getSite = cache(async (): Promise<Site> => {
  try { return merge(await readSaved()); }
  catch (e) { console.error('getSite failed, using defaults:', e); return defaults; }
});

// Admin panel: must NOT silently fall back to defaults (saving them would overwrite real data).
export async function getSiteStrict(): Promise<Site> { return merge(await readSaved()); }

export async function saveSite(data: Partial<Site>) {
  if (supabaseConfigured()) {
    const { error } = await sb().from('site_content').upsert({ id: 'main', data, updated_at: new Date().toISOString() });
    if (error) throw new Error(`${error.code ?? ''} ${error.message}`.trim());
    return;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(data, null, 2), 'utf8');
}

export const whatsappLink = (num: string, text?: string) => `https://wa.me/${num}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
