import type { Metadata } from 'next';
import { Phone, MessageCircle } from 'lucide-react';
import { Img } from '@/components/Img';
import { getSite, whatsappLink } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Portfolio', description: 'Portfolio of Nasir Hayat — projects, skills and experience.' };

export default async function Page() {
  const { portfolio: p, company } = await getSite();
  return (
    <main id="main" className="pf">
      <section className="pf-hero"><div className="wrap pf-hero-in">
        <div><p className="hero-tag">Portfolio</p><h1>{p.name}</h1><p className="pf-role">{p.role}</p><p className="pf-bio">{p.bio}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={whatsappLink(company.whatsappNumber, `Hello ${p.name}, I saw your portfolio.`)}><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>
            <a className="btn btn-ghost" href={company.phoneHref}><Phone size={17} aria-hidden="true" /> {company.phone}</a></div></div>
        {p.photo && <Img className="pf-photo" src={p.photo} alt={p.name} width={640} height={640} priority sizes="(max-width: 800px) 80vw, 380px" />}
      </div></section>
      <section className="section"><div className="wrap">
        <h2 className="pf-h">Skills</h2><ul className="pf-skills">{p.skills.map((s) => <li key={s}>{s}</li>)}</ul></div></section>
      <section className="section alt"><div className="wrap"><h2 className="pf-h">Selected work</h2>
        <ul className="pf-works">{p.works.map((w, i) => (
          <li key={i}>{w.image && <Img src={w.image} alt={w.title} width={w.w} height={w.h} sizes="(max-width: 700px) 100vw, 380px" />}
            <div><span>{w.category}</span><h3>{w.title}</h3>{w.desc && <p>{w.desc}</p>}</div></li>))}</ul></div></section>
      <section className="section"><div className="wrap"><h2 className="pf-h">Experience</h2>
        <ol className="pf-time">{p.experience.map((e, i) => <li key={i}><b>{e.year}</b><div><h3>{e.title}</h3><p>{e.text}</p></div></li>)}</ol></div></section>
    </main>
  );
}
