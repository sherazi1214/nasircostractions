'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Img as Image } from './Img';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
type Item = { src: string; w: number; h: number; caption: string };

export function Gallery({ gallery, limit }: { gallery: Item[]; limit?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const items = limit ? gallery.slice(0, limit) : gallery;
  const n = items.length;

  const go = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + n) % n)), [n]);
  const close = useCallback(() => { setOpen(null); lastFocus.current?.focus(); }, []);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [open, go, close]);

  const cur = open === null ? null : items[open];
  return (
    <>
      <ul className="mosaic">
        {items.map((g, k) => (
          <li key={g.src} className={g.w > g.h ? 'wide' : 'tallc'}>
            <button onClick={(e) => { lastFocus.current = e.currentTarget; setOpen(k); }} aria-label={`Open photo: ${g.caption}`}>
              <Image src={g.src} alt={g.caption} width={g.w} height={g.h} quality={90} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 380px" />
              <span className="cap"><Expand size={15} aria-hidden="true" /> {g.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <button ref={closeRef} className="lb-close" onClick={close} aria-label="Close"><X /></button>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo"><ChevronLeft size={28} /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image src={cur.src} alt={cur.caption} width={cur.w} height={cur.h} quality={95} sizes="90vw" priority />
            <figcaption>{cur.caption} <span>{(open ?? 0) + 1} / {n}</span></figcaption>
          </figure>
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo"><ChevronRight size={28} /></button>
        </div>
      )}
    </>
  );
}
