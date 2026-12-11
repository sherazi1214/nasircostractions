'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';


export function Header({ company, nav }: { company: { name: string; phone: string; phoneHref: string; city: string; pecCategory: string }; nav: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-in">
          <span>PEC Licensed Contractor · Category {company.pecCategory}</span>
          <span className="topbar-right">
            <a href={company.phoneHref}><Phone size={13} aria-hidden="true" /> {company.phone}</a>
            <span className="sep" aria-hidden="true">|</span>
            <span>{company.city}, Pakistan</span>
          </span>
        </div>
      </div>
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap header-in">
          <Link href="/" className="brand" aria-label={`${company.name} — home`} onClick={() => setOpen(false)}>
            <Image src="/images/logo-light.png" alt={company.name} width={859} height={481} priority sizes="150px" />
          </Link>
          <nav className={`nav${open ? ' open' : ''}`} aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={(n.href === '/' ? pathname === '/' : pathname.startsWith(n.href)) ? 'page' : undefined} className={(n.href === '/' ? pathname === '/' : pathname.startsWith(n.href)) ? 'active' : ''}>{n.label}</Link>
            ))}
            <Link href="/contact" className="btn btn-primary nav-cta">Get a Quote <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </nav>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
