'use client';
/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import './admin.css';
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Building2, ChevronDown, Eye, EyeOff, FolderKanban, FolderOpen, GripVertical, Images, LayoutDashboard, LogOut, Menu, Monitor, PanelTop, Plus, Save, Smartphone, SlidersHorizontal, Trash2, Undo2, Upload, UserRound, Wrench, X } from 'lucide-react';

type Img = { src: string; w: number; h: number };
type F = { k: string; label: string; t?: 'text' | 'area' | 'num' | 'image'; wk?: string; hk?: string; full?: boolean };
const Used = createContext<string[]>([]);
const toast = (m: string, t: 'ok' | 'err' = 'ok') => window.dispatchEvent(new CustomEvent('adm-toast', { detail: { m, t } }));

const dims = (src: string) => new Promise<Img>((res) => { const i = new window.Image(); i.onload = () => res({ src, w: i.naturalWidth, h: i.naturalHeight }); i.onerror = () => res({ src, w: 1000, h: 700 }); i.src = src; });
async function upload(file: File): Promise<Img> {
  // Image size (Safari can't decode some formats with createImageBitmap, so fall back to an <img> element)
  const size = await createImageBitmap(file).then(
    (b) => ({ w: b.width, h: b.height }),
    async () => { const u = URL.createObjectURL(file); const d = await dims(u); URL.revokeObjectURL(u); return { w: d.w, h: d.h }; }
  );
  const post = (init: RequestInit) => fetch('/api/admin/upload', { method: 'POST', ...init });
  // 1) Ask the server for a direct-to-Supabase upload link (no host request-size limit)
  const s = await post({ headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: file.type, size: file.size }) });
  const j = await s.json().catch(() => ({}));
  if (!s.ok) throw new Error(j.error || 'Upload failed');
  if (j.mode === 'direct') {
    try {
      const fd = new FormData(); fd.append('cacheControl', '31536000'); fd.append('', file);
      const u = await fetch(j.signedUrl, { method: 'PUT', headers: { 'x-upsert': 'false' }, body: fd });
      if (u.ok) return { src: j.src, ...size };
    } catch { /* fall back to uploading through the server below */ }
  }
  // 2) Local development, or fallback: upload through the server
  const fd = new FormData(); fd.append('file', file);
  const r = await post({ body: fd }); const k = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(k.error || (file.size > 4 * 1024 * 1024 ? 'Upload failed. Try an image under 4MB.' : 'Upload failed'));
  return { src: k.src, ...size };
}
const imgs = (fl: FileList | File[] | null) => Array.from(fl ?? []).filter((f) => f.type.startsWith('image/'));

function Toaster() {
  const [t, setT] = useState<{ id: number; m: string; t: string }[]>([]);
  useEffect(() => { const h = (e: any) => { const id = Date.now() + Math.random(); setT((x) => [...x, { id, ...e.detail }]); setTimeout(() => setT((x) => x.filter((y) => y.id !== id)), 3500); }; window.addEventListener('adm-toast', h); return () => window.removeEventListener('adm-toast', h); }, []);
  return <div className="adm-toasts">{t.map((x) => <div key={x.id} className={`adm-toast ${x.t}`}>{x.m}</div>)}</div>;
}

function Drop({ onFiles, label, multiple }: { onFiles: (f: File[]) => void; label: string; multiple?: boolean }) {
  const [on, setOn] = useState(false); const ref = useRef<HTMLInputElement>(null);
  return (
    <div className={`adm-drop${on ? ' on' : ''}`} onClick={() => ref.current?.click()} onDragOver={(e) => { e.preventDefault(); setOn(true); }} onDragLeave={() => setOn(false)}
      onDrop={(e) => { e.preventDefault(); setOn(false); onFiles(imgs(e.dataTransfer.files)); }} role="button" tabIndex={0}>
      <Upload size={22} /><div><b>{label}</b></div><small>Drag an image here or click to browse (max 8MB)</small>
      <input ref={ref} type="file" accept="image/*" multiple={multiple} hidden onChange={(e) => { onFiles(imgs(e.target.files)); e.target.value = ''; }} />
    </div>
  );
}

function Picker({ onPick, onClose }: { onPick: (i: Img) => void; onClose: () => void }) {
  const used = useContext(Used); const [files, setFiles] = useState<string[]>([]); const [busy, setBusy] = useState(false);
  useEffect(() => { fetch('/api/admin/media').then((r) => r.json()).then((j) => setFiles((j.files ?? []).map((f: any) => f.src))); }, []);
  const all = [...new Set([...files, ...used])];
  const pick = async (src: string) => { onPick(await dims(src)); onClose(); };
  return (
    <div className="adm-modal" onClick={onClose}><div className="adm-mbox" onClick={(e) => e.stopPropagation()}>
      <div className="adm-mh"><h2>Choose image</h2><button className="adm-btn sm" onClick={onClose}><X size={15} /></button></div>
      <Drop label={busy ? 'Uploading…' : 'Upload a new image'} onFiles={async (f) => { if (!f[0]) return; setBusy(true); try { onPick(await upload(f[0])); onClose(); } catch (e: any) { toast(e.message, 'err'); setBusy(false); } }} />
      <h3 style={{ marginBottom: 10 }}>Library ({all.length})</h3>
      <div className="adm-lib">{all.map((s) => <button key={s} onClick={() => pick(s)}><img src={s} alt="" loading="lazy" /></button>)}</div>
    </div></div>
  );
}

function ImageField({ value, onPick, onClear }: { value?: string; onPick: (i: Img) => void; onClear?: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="adm-img full">
      {value ? <img src={value} alt="" /> : <div className="adm-noimg">No image</div>}
      <button type="button" className="adm-btn" onClick={() => setOpen(true)}><Images size={16} /> {value ? 'Change' : 'Choose image'}</button>
      {value && onClear && <button type="button" className="adm-btn dng" onClick={onClear}><Trash2 size={16} /> Remove</button>}
      {open && <Picker onPick={onPick} onClose={() => setOpen(false)} />}
    </div>
  );
}

function useReorder(items: any[], onChange: (v: any[]) => void) {
  const from = useRef<number | null>(null); const [over, setOver] = useState<number | null>(null);
  return (n: number) => ({
    onDragStart: () => { from.current = n; }, onDragEnd: () => { from.current = null; setOver(null); },
    onDragOver: (e: React.DragEvent) => { e.preventDefault(); setOver(n); },
    onDrop: () => { const f = from.current; setOver(null); from.current = null; if (f === null || f === n) return; const a = [...items]; const [m] = a.splice(f, 1); a.splice(n, 0, m); onChange(a); },
    over: over === n
  });
}

function Card({ head, drag, open: o0, onDelete, children }: { head: string; drag: any; open?: boolean; onDelete: () => void; children: React.ReactNode }) {
  const [open, setOpen] = useState(!!o0);
  return (
    <div className={`adm-card${drag.over ? ' over' : ''}`} onDragOver={drag.onDragOver} onDrop={drag.onDrop}>
      <div className="adm-ch" draggable onDragStart={drag.onDragStart} onDragEnd={drag.onDragEnd} onClick={() => setOpen(!open)}>
        <GripVertical size={17} className="grip" /><b>{head || '(empty)'}</b>
        <button type="button" className="adm-btn sm dng" onClick={(e) => { e.stopPropagation(); if (confirm('Delete this item?')) onDelete(); }}><Trash2 size={14} /></button>
        <ChevronDown size={18} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: '.15s' }} />
      </div>
      {open && <div className="adm-cb">{children}</div>}
    </div>
  );
}

function Field({ f, it, set }: { f: F; it: any; set: (p: any) => void }) {
  if (f.t === 'image') return <ImageField value={it[f.k]} onPick={(r) => set({ [f.k]: r.src, ...(f.wk ? { [f.wk]: r.w } : {}), ...(f.hk ? { [f.hk]: r.h } : {}) })} />;
  return (
    <label className={`adm-f${f.full || f.t === 'area' ? ' full' : ''}`}>{f.label}
      {f.t === 'area' ? <textarea rows={3} value={it[f.k] ?? ''} onChange={(e) => set({ [f.k]: e.target.value })} />
        : <input type={f.t === 'num' ? 'number' : 'text'} step="any" value={it[f.k] ?? ''} onChange={(e) => set({ [f.k]: f.t === 'num' ? Number(e.target.value) : e.target.value })} />}
    </label>
  );
}

function List({ items, fields, make, onChange, title, addLabel }: { items: any[]; fields: F[]; make: () => any; onChange: (v: any[]) => void; title: (i: any) => string; addLabel?: string }) {
  const drag = useReorder(items, onChange); const set = (n: number, p: any) => onChange(items.map((x, i) => (i === n ? { ...x, ...p } : x)));
  return (
    <div>
      {items.map((it, n) => <Card key={n} head={`${n + 1}. ${title(it)}`} drag={drag(n)} open={items.length <= 3} onDelete={() => onChange(items.filter((_, i) => i !== n))}>
        {fields.map((f) => <Field key={f.k} f={f} it={it} set={(p) => set(n, p)} />)}</Card>)}
      <button type="button" className="adm-btn pri" onClick={() => onChange([...items, make()])}><Plus size={16} /> {addLabel ?? 'Add new'}</button>
    </div>
  );
}

function Text({ label, value, onChange, area, full }: { label: string; value: any; onChange: (v: string) => void; area?: boolean; full?: boolean }) {
  return <label className={`adm-f${full || area ? ' full' : ''}`}>{label}{area ? <textarea rows={4} value={value ?? ''} onChange={(e) => onChange(e.target.value)} /> : <input value={value ?? ''} onChange={(e) => onChange(e.target.value)} />}</label>;
}

function GalleryGrid({ items, onChange }: { items: any[]; onChange: (v: any[]) => void }) {
  const drag = useReorder(items, onChange); const [busy, setBusy] = useState(false);
  async function add(fl: File[]) {
    setBusy(true); const add: any[] = [];
    for (const f of fl) { try { const r = await upload(f); add.push({ ...r, caption: f.name.replace(/\.[^.]+$/, '') }); } catch (e: any) { toast(e.message, 'err'); } }
    if (add.length) { onChange([...items, ...add]); toast(`${add.length} photo(s) added — don't forget to Save`); } setBusy(false);
  }
  return (
    <>
      <Drop multiple label={busy ? 'Uploading…' : 'Add multiple photos at once'} onFiles={add} />
      <div className="adm-grid">{items.map((g, n) => { const d = drag(n); return (
        <div key={n} className="adm-tile" draggable onDragStart={d.onDragStart} onDragEnd={d.onDragEnd} onDragOver={d.onDragOver} onDrop={d.onDrop} style={d.over ? { outline: '2px dashed #f26a1b' } : undefined}>
          <img src={g.src} alt={g.caption} /><div><input value={g.caption} onChange={(e) => onChange(items.map((x, i) => (i === n ? { ...x, caption: e.target.value } : x)))} />
            <button className="adm-btn sm dng" onClick={() => onChange(items.filter((_, i) => i !== n))} aria-label="Delete"><Trash2 size={14} /></button></div></div>); })}</div>
      <p className="adm-note" style={{ marginTop: 12 }}>Tip: drag tiles to change their order.</p>
    </>
  );
}

function Media({ used }: { used: string[] }) {
  const [files, setFiles] = useState<any[] | null>(null);
  const load = () => fetch('/api/admin/media').then((r) => r.json()).then((j) => setFiles(j.files ?? []));
  useEffect(() => { load(); }, []);
  async function add(fl: File[]) { for (const f of fl) { try { await upload(f); } catch (e: any) { toast(e.message, 'err'); } } load(); }
  async function del(name: string, src: string) {
    if (!confirm(used.includes(src) ? 'This image is used on the site. Delete it anyway?' : 'Delete this item?')) return;
    await fetch('/api/admin/media?name=' + name, { method: 'DELETE' }); load();
  }
  return (
    <>
      <Drop multiple label="Upload to library" onFiles={add} />
      {files === null ? <p>Loading…</p> : <div className="adm-grid">{files.map((f) => (
        <div key={f.name} className="adm-tile" style={{ cursor: 'default' }}><img src={f.src} alt="" /><div style={{ alignItems: 'center' }}>
          <small style={{ flex: 1 }}>{(f.size / 1024).toFixed(0)} KB{used.includes(f.src) ? ' · in use' : ''}</small>
          <button className="adm-btn sm dng" onClick={() => del(f.name, f.src)}><Trash2 size={14} /></button></div></div>))}</div>}
      {files?.length === 0 && <p className="adm-note">No uploads yet.</p>}
    </>
  );
}

function Preview({ v }: { v: number }) {
  const [path, setPath] = useState('/'); const [mob, setMob] = useState(false);
  return (
    <div className="adm-pv"><div className="adm-pvbar">
      <select value={path} onChange={(e) => setPath(e.target.value)}>{['/', '/about', '/services', '/projects', '/gallery', '/contact', '/portfolio'].map((p) => <option key={p}>{p}</option>)}</select>
      <button className={`adm-btn sm${!mob ? ' pri' : ''}`} onClick={() => setMob(false)}><Monitor size={15} /> Desktop</button>
      <button className={`adm-btn sm${mob ? ' pri' : ''}`} onClick={() => setMob(true)}><Smartphone size={15} /> Mobile</button>
      <small className="adm-note">Shows the last saved version.</small></div>
      <div className="adm-frame"><iframe key={v + path} src={path} style={{ width: mob ? 390 : '100%' }} title="Preview" /></div></div>
  );
}

const TABS = [['dash', 'Dashboard', LayoutDashboard], ['company', 'Company', Building2], ['hero', 'Hero slides', SlidersHorizontal], ['gallery', 'Gallery', Images], ['projects', 'Projects', FolderKanban], ['services', 'Services', Wrench], ['pages', 'Page images', PanelTop], ['portfolio', 'Portfolio', UserRound], ['media', 'Media library', FolderOpen], ['preview', 'Live preview', Eye]] as const;
type Tab = (typeof TABS)[number][0];

export function Admin() {
  const [auth, setAuth] = useState<{ ok: boolean; configured: boolean; email?: string } | null>(null);
  const [form, setForm] = useState({ email: '', password: '' }); const [show, setShow] = useState(false); const [err, setErr] = useState('');
  const [site, setSite] = useState<any>(null); const [tab, setTab] = useState<Tab>('dash'); const [dirty, setDirty] = useState(false);
  const [menu, setMenu] = useState(false); const [v, setV] = useState(0); const [saving, setSaving] = useState(false);
  const [loadErr, setLoadErr] = useState<{ hint: string; detail?: string } | null>(null);
  const saveRef = useRef<() => void>(() => {});

  const load = async () => {
    setLoadErr(null);
    try {
      const r = await fetch('/api/admin/site');
      if (r.ok) { setSite(await r.json()); setDirty(false); return; }
      if (r.status === 401) { setAuth({ ok: false, configured: true }); return; }
      const j = await r.json().catch(() => ({}));
      setLoadErr({ hint: j.hint || 'The server could not load your data.', detail: j.detail });
    } catch { setLoadErr({ hint: 'Could not reach the server. Check your internet connection and try again.' }); }
  };
  useEffect(() => { fetch('/api/admin/login').then((r) => r.json()).then((j) => { setAuth(j); if (j.ok) load(); }).catch(() => setAuth({ ok: false, configured: true })); }, []);
  useEffect(() => { const h = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); }; window.addEventListener('beforeunload', h); return () => window.removeEventListener('beforeunload', h); }, [dirty]);
  useEffect(() => { const h = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); saveRef.current(); } }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
  const used = useMemo(() => [...new Set([...JSON.stringify(site ?? {}).matchAll(/"((?:\/images\/|\/api\/uploads\/|https?:\/\/[^"]+\/storage\/v1\/object\/public\/uploads\/)[^"]+)"/g)].map((m) => m[1]))], [site]);

  const upd = (fn: (d: any) => void) => { const d = structuredClone(site); fn(d); setSite(d); setDirty(true); };

  async function login(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) }); const j = await r.json().catch(() => ({}));
    if (r.ok) { setAuth({ ok: true, configured: true, email: j.email }); load(); }
    else setErr(j.error === 'locked' ? 'Too many attempts. Try again in 15 minutes.' : 'Incorrect email or password.');
  }
  async function save() {
    if (!site || saving) return; setSaving(true);
    const d = structuredClone(site);
    d.company.phoneHref = 'tel:' + String(d.company.phone).replace(/[^\d+]/g, '');
    d.projects = d.projects.map((p: any, i: number) => ({ ...p, no: String(i + 1).padStart(2, '0') }));
    d.projectsTotal = d.projects.reduce((s: number, p: any) => s + Number(p.value || 0), 0).toFixed(2);
    d.portfolio.skills = (typeof d.portfolio.skills === 'string' ? d.portfolio.skills.split(',') : d.portfolio.skills).map((s: string) => s.trim()).filter(Boolean);
    const r = await fetch('/api/admin/site', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
    if (r.ok) { setSite(d); setDirty(false); setV((x) => x + 1); toast('Saved — website updated'); } else { const j = await r.json().catch(() => ({})); toast(r.status === 401 ? 'Session expired — please log in again' : 'Save failed — ' + (j.hint || 'check your Supabase settings'), 'err'); }
    setSaving(false);
  }
  saveRef.current = save;

  if (auth === null) return <div className="adm" style={{ display: 'grid', placeItems: 'center' }}>Loading…</div>;
  if (!auth.ok) return (
    <div className="adm adm-login"><Toaster />
      <div className="adm-lbrand"><h2>Nasir Hayat<br />Admin Panel</h2><p>Manage your website’s images, text, projects and portfolio, all from one place.</p></div>
      <div className="adm-lform"><form onSubmit={login}><h1>Login</h1>
        {!auth.configured && <p className="adm-err">Admin is not set up yet. Set ADMIN_EMAIL (Gmail), ADMIN_PASSWORD and ADMIN_SECRET in <b>.env.local</b>, then restart the server.</p>}
        <label className="adm-f">Gmail<input type="email" autoComplete="username" placeholder="yourname@gmail.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required autoFocus /></label>
        <label className="adm-f">Password<div className="adm-pw"><input type={show ? 'text' : 'password'} autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <button type="button" onClick={() => setShow(!show)} aria-label="Show password">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
        {err && <p className="adm-err">{err}</p>}<button className="adm-btn pri" style={{ justifyContent: 'center' }} disabled={!auth.configured}>Login</button>
      </form></div></div>
  );
  if (!site && loadErr) return (
    <div className="adm" style={{ display: 'grid', placeItems: 'center', padding: 20 }}>
      <div className="adm-card" style={{ maxWidth: 560, padding: 28 }}>
        <h2 style={{ margin: '0 0 10px' }}>Could not load your website data</h2>
        <p className="adm-err" style={{ margin: '0 0 12px' }}>{loadErr.hint}</p>
        {loadErr.detail && <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', background: '#f4f6fb', padding: 12, borderRadius: 8, fontSize: 12, margin: '0 0 16px' }}>{loadErr.detail}</pre>}
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="adm-btn pri" onClick={load}>Try again</button>
          <button className="adm-btn" onClick={async () => { await fetch('/api/admin/login', { method: 'DELETE' }); setLoadErr(null); setAuth({ ok: false, configured: true }); }}>Log out</button>
        </div>
      </div>
    </div>
  );
  if (!site) return <div className="adm" style={{ display: 'grid', placeItems: 'center' }}>Loading…</div>;

  const co = site.company, pf = site.portfolio, pages = ['about', 'services', 'projects', 'gallery', 'contact'];
  const counts: Record<string, number> = { hero: site.slides.length, gallery: site.gallery.length, projects: site.projects.length, services: site.services.length, portfolio: pf.works.length, media: used.length };
  const cur = TABS.find((t) => t[0] === tab)!;
  return (
    <Used.Provider value={used}><div className="adm"><Toaster />
      <aside className={`adm-side${menu ? ' open' : ''}`}>
        <div className="adm-brand"><i>N</i> Nasir Hayat</div>
        {TABS.map(([k, l, Ic]) => <button key={k} className={`adm-nav${tab === k ? ' on' : ''}`} onClick={() => { setTab(k); setMenu(false); }}><Ic size={18} /> {l}{counts[k] !== undefined && k !== 'media' ? <small>{counts[k]}</small> : null}</button>)}
        <div className="adm-sp" /><div className="adm-who">{auth.email}</div>
        <button className="adm-nav" onClick={async () => { await fetch('/api/admin/login', { method: 'DELETE' }); setAuth({ ok: false, configured: true }); setSite(null); }}><LogOut size={18} /> Logout</button>
      </aside>
      <div className="adm-main">
        <div className="adm-top"><button className="adm-btn adm-burger" onClick={() => setMenu(!menu)} aria-label="Menu"><Menu size={18} /></button>
          <h1>{cur[1]} {dirty && <span className="adm-dirty">Unsaved changes</span>}</h1>
          <a className="adm-btn" href="/" target="_blank"><Eye size={16} /> Site</a>
          {dirty && <button className="adm-btn" onClick={() => confirm('Discard all unsaved changes?') && load()}><Undo2 size={16} /> Discard</button>}
          <button className="adm-btn pri" onClick={save} disabled={saving || !dirty}><Save size={16} /> {saving ? 'Saving…' : 'Save'}</button></div>
        <div className="adm-body">

          {tab === 'dash' && <>
            <div className="adm-stats">{([['hero', 'Hero slides'], ['gallery', 'Gallery photos'], ['projects', 'Projects'], ['services', 'Services'], ['portfolio', 'Portfolio works']] as const).map(([k, l]) =>
              <button key={k} className="adm-stat" onClick={() => setTab(k)}><b>{counts[k]}</b><span>{l}</span></button>)}</div>
            <div className="adm-panel"><h2>Quick actions</h2><div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="adm-btn" onClick={() => setTab('gallery')}><Upload size={16} /> Add photos to Gallery</button>
              <button className="adm-btn" onClick={() => setTab('pages')}><PanelTop size={16} /> Change page banners</button>
              <button className="adm-btn" onClick={() => setTab('portfolio')}><UserRound size={16} /> Edit Portfolio</button>
              <button className="adm-btn" onClick={() => setTab('preview')}><Eye size={16} /> Live preview</button></div></div>
            <div className="adm-panel"><h2>Tips</h2><p className="adm-note">Changes are not live until you click Save (or press Ctrl+S). Drag cards and photos to change their order.</p></div></>}

          {tab === 'company' && <div className="adm-panel"><div className="adm-form">
            {([['name', 'Company name'], ['tagline', 'Tagline'], ['phone', 'Phone'], ['whatsappNumber', 'WhatsApp (digits only, 92…)'], ['address', 'Address'], ['pecLicense', 'PEC licence'], ['ntn', 'NTN'], ['city', 'City']] as const).map(([k, l]) =>
              <Text key={k} label={l} value={co[k]} onChange={(x) => upd((d) => { d.company[k] = x; })} />)}</div></div>}

          {tab === 'hero' && <List items={site.slides} title={(i) => i.label} make={() => ({ image: '', alt: '', label: 'New', tag: '', title: 'Heading *highlight*', copy: '', cta: { label: 'Learn more', href: '/' } })} onChange={(x) => upd((d) => { d.slides = x; })}
            fields={[{ k: 'image', label: 'Image', t: 'image' }, { k: 'label', label: 'Tab label' }, { k: 'tag', label: 'Tag' }, { k: 'title', label: 'Title (*word* = orange)', full: true }, { k: 'copy', label: 'Text', t: 'area' }]} />}

          {tab === 'gallery' && <GalleryGrid items={site.gallery} onChange={(x) => upd((d) => { d.gallery = x; })} />}

          {tab === 'projects' && <List items={site.projects} title={(i) => i.client} make={() => ({ no: '', client: '', title: '', scope: '', value: 0, period: '' })} onChange={(x) => upd((d) => { d.projects = x; })}
            fields={[{ k: 'client', label: 'Client' }, { k: 'title', label: 'Title' }, { k: 'value', label: 'Value (PKR million)', t: 'num' }, { k: 'period', label: 'Period' }, { k: 'scope', label: 'Scope', t: 'area' }]} />}

          {tab === 'services' && <List items={site.services} title={(i) => i.title} make={() => ({ icon: 'building', title: 'New service', desc: '' })} onChange={(x) => upd((d) => { d.services = x; })}
            fields={[{ k: 'title', label: 'Title', full: true }, { k: 'desc', label: 'Description', t: 'area' }]} />}

          {tab === 'pages' && <>
            <div className="adm-panel"><h2>Banner image for each page</h2>{pages.map((p) => <div key={p} style={{ marginBottom: 16 }}><b style={{ textTransform: 'capitalize' }}>{p}</b>
              <ImageField value={site.banners[p]} onPick={(r) => upd((d) => { d.banners[p] = r.src; })} onClear={() => upd((d) => { d.banners[p] = ''; })} /></div>)}</div>
            <div className="adm-panel"><h2>Home / About photos (2)</h2>{site.aboutImages.map((im: any, n: number) => <div key={n} style={{ marginBottom: 16 }}><b>Photo {n + 1}</b>
              <ImageField value={im.src} onPick={(r) => upd((d) => { Object.assign(d.aboutImages[n], r); })} /></div>)}</div></>}

          {tab === 'portfolio' && <>
            <div className="adm-panel"><h2>Profile — <a href="/portfolio" target="_blank">/portfolio</a></h2><div className="adm-form">
              <Text label="Name" value={pf.name} onChange={(x) => upd((d) => { d.portfolio.name = x; })} />
              <Text label="Role" value={pf.role} onChange={(x) => upd((d) => { d.portfolio.role = x; })} />
              <Text area label="Bio" value={pf.bio} onChange={(x) => upd((d) => { d.portfolio.bio = x; })} />
              <Text full label="Skills (comma-separated)" value={Array.isArray(pf.skills) ? pf.skills.join(', ') : pf.skills} onChange={(x) => upd((d) => { d.portfolio.skills = x; })} />
              <b className="full">Profile photo</b><ImageField value={pf.photo} onPick={(r) => upd((d) => { d.portfolio.photo = r.src; })} onClear={() => upd((d) => { d.portfolio.photo = ''; })} /></div></div>
            <div className="adm-panel"><h2>Experience / Timeline</h2><List items={pf.experience} title={(i) => `${i.year} ${i.title}`} make={() => ({ year: '', title: '', text: '' })} onChange={(x) => upd((d) => { d.portfolio.experience = x; })}
              fields={[{ k: 'year', label: 'Year' }, { k: 'title', label: 'Title' }, { k: 'text', label: 'Detail', t: 'area' }]} /></div>
            <div className="adm-panel"><h2>Selected works</h2><List items={pf.works} title={(i) => i.title} addLabel="Add new work" make={() => ({ image: '', w: 1000, h: 700, title: 'New work', category: '', desc: '' })} onChange={(x) => upd((d) => { d.portfolio.works = x; })}
              fields={[{ k: 'image', label: 'Image', t: 'image', wk: 'w', hk: 'h' }, { k: 'title', label: 'Title' }, { k: 'category', label: 'Category' }, { k: 'desc', label: 'Description', t: 'area' }]} /></div></>}

          {tab === 'media' && <Media used={used} />}
          {tab === 'preview' && <Preview v={v} />}
        </div></div></div></Used.Provider>
  );
}
