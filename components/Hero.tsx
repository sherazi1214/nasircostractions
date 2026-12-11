'use client';
import { useEffect, useState } from 'react';
import { Img as Image } from './Img';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
type Slide = { image: string; label: string; tag: string; title: string; copy: string; cta: { label: string; href: string } };
type Co = { phone: string; phoneHref: string };

const SLIDE_MS = 6500;

function Plain({ text }: { text: string }) {
  return <>{text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, index) =>
    part.startsWith('*') && part.endsWith('*')
      ? <em key={index}>{part.slice(1, -1)}</em>
      : <span key={index}>{part}</span>
  )}</>;
}

export function Hero({ slides, company }: { slides: Slide[]; company: Co }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const safeSlides = slides.length ? slides : [{ image: '/images/hero-engineer.jpg', label: 'Construction', tag: 'Building the future', title: 'Build a Better *Tomorrow* Together', copy: 'Construction and finishing services delivered with care, quality and discipline.', cta: { label: 'Explore our services', href: '/services' } }];
  const n = safeSlides.length;

  useEffect(() => {
    if (paused || reduce || n < 2) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, reduce, n]);

  const s = safeSlides[i] ?? safeSlides[0];
  return (
    <section className={`hero${paused || reduce ? ' paused' : ''}${reduce ? ' reduced' : ''}`} aria-roledescription="carousel" aria-label="Featured"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}>
      <div className="hero-slides" aria-hidden="true">
        {safeSlides.map((sl, k) => (
          <div key={sl.image} className={`hero-slide${k === i ? ' on' : ''}`}>
            <Image src={sl.image} alt="" fill priority={k === 0} sizes="100vw" quality={90} />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-in">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="hero-copy" aria-live="polite"
            initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -14 }} transition={{ duration: 0.5 }}>
            <p className="hero-tag">{s.tag}</p>
            <h1><Plain text={s.title} /></h1>
            <p className="hero-lead">{s.copy}</p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href={s.cta.href}>{s.cta.label} <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="btn btn-ghost btn-lg" href={company.phoneHref}><Phone size={17} aria-hidden="true" /> Call {company.phone}</a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero-tabs-wrap">
        <div className="wrap">
          <div className="hero-tabs" role="tablist" aria-label="Choose slide">
            {safeSlides.map((sl, k) => (
              <button type="button" key={sl.image} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
                <span className="bar"><i /></span>
                <span className="lbl"><b>{String(k + 1).padStart(2, '0')}</b> {sl.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
