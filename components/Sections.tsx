import { Img as Image } from './Img';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Phone, Quote } from 'lucide-react';
import { Reveal } from './Reveal';
import { Icon } from './Icon';
import { Heading } from './Heading';
import { getSite, whatsappLink as wa } from '@/lib/site';
import { mapsLink } from '@/lib/content';

export async function Stats() {
  const { stats } = await getSite();
  return (
    <section className="stats" aria-label="Key figures">
      <div className="wrap">
        <ul className="stats-bar">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong><small>{s.label}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function About({ full }: { full?: boolean }) {
  const { company, aboutPoints, ceoQuote, aboutImages } = await getSite();
  return (
    <section className="section">
      <div className="wrap about">
        <Reveal className="about-media">
          <div className="ph tall"><Image src={aboutImages[0].src} alt={aboutImages[0].alt} width={aboutImages[0].w} height={aboutImages[0].h} sizes="(max-width: 900px) 60vw, 320px" /></div>
          <div className="ph short"><Image src={aboutImages[1].src} alt={aboutImages[1].alt} width={aboutImages[1].w} height={aboutImages[1].h} sizes="(max-width: 900px) 50vw, 260px" /></div>
          <div className="badge"><strong>Since {company.founded}</strong><span>Islamabad, Pakistan</span></div>
        </Reveal>
        <div className="about-copy">
          <Reveal>
            <Heading kicker="Who we are" title={<>Detail-driven builders you can <em>trust</em> with the handover.</>} />
            <p>
              {company.name} is an Islamabad-based construction firm focused on dependable, detail-driven building works — completion, finishing,
              fit-out, renovation and external development for public and private clients. We combine disciplined project management, transparent
              communication and rigorous quality control to hand over spaces that are safe, durable and ready for use.
            </p>
            <ul className="ticks">
              {aboutPoints.map((p) => <li key={p}><CheckCircle2 size={20} aria-hidden="true" /> {p}</li>)}
            </ul>
            {!full && <Link className="btn btn-dark" href="/about">More about us <ArrowRight size={17} aria-hidden="true" /></Link>}
          </Reveal>
          {full && (
            <Reveal delay={0.1}>
              <figure className="quote">
                <Quote size={28} aria-hidden="true" />
                <blockquote>“{ceoQuote.text}”</blockquote>
                <figcaption><strong>{ceoQuote.by}</strong>, {ceoQuote.org}</figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export async function ServicesGrid({ alt = true, showLink }: { alt?: boolean; showLink?: boolean }) {
  const { services } = await getSite();
  return (
    <section className={`section${alt ? ' alt' : ''}`}>
      <div className="wrap">
        <Reveal><Heading kicker="What we do" title={<>Solutions for every <em>stage of the build.</em></>} lead="From groundwork to final finishes, one accountable team covers civil, architectural, MEP and fabrication scopes." /></Reveal>
        <ul className="cards">
          {services.map((s, k) => (
            <Reveal as="li" key={s.title} delay={(k % 3) * 0.07} className="card">
              <span className="card-ic"><Icon name={s.icon} size={28} /></span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </ul>
        {showLink && <div className="center"><Link className="btn btn-dark" href="/services">All services & capabilities <ArrowRight size={17} aria-hidden="true" /></Link></div>}
      </div>
    </section>
  );
}

export async function Sectors({ alt }: { alt?: boolean }) {
  const { sectors } = await getSite();
  return (
    <section className={`section${alt ? ' alt' : ''}`}>
      <div className="wrap">
        <Reveal><Heading kicker="Where we work" title={<>Experience across <em>every sector.</em></>} /></Reveal>
        <ul className="cards">
          {sectors.map((s, k) => (
            <Reveal as="li" key={s.title} delay={(k % 3) * 0.07} className="card slim">
              <span className="card-ic"><Icon name={s.icon} size={26} /></span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function Projects({ limit, showLink }: { limit?: number; showLink?: boolean }) {
  const { projects, projectsTotal } = await getSite();
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <section className="section dark">
      <div className="wrap">
        <Reveal><Heading light title="Landmark work for Pakistan Television." lead="Four work orders at PTV facilities across Islamabad, Mirpur and Quetta — each finished at 100% completion." /></Reveal>
        <div className="total">
          <div><span className="total-label">Total value of work executed</span><strong>PKR {projectsTotal} million</strong></div>
          <p>“Work is satisfactory.” — Employer’s remarks, PTV HQ Islamabad performance certificate, 18 July 2025.</p>
        </div>
        <ol className="worklist">
          {list.map((p) => (
            <li key={p.no} className="work">
              <span className="work-no">{p.no}</span>
              <div className="work-main">
                <p className="work-client">{p.client}</p>
                <h3>{p.title}</h3>
                <p className="work-scope">{p.scope}</p>
              </div>
              <div className="work-meta">
                <strong>PKR {p.value.toFixed(2)}M</strong>
                <span>{p.period}</span>
                <span className="pill"><CheckCircle2 size={14} aria-hidden="true" /> Completed 100%</span>
              </div>
            </li>
          ))}
        </ol>
        {showLink && <div className="center"><Link className="btn btn-primary" href="/projects">All project details <ArrowRight size={17} aria-hidden="true" /></Link></div>}
      </div>
    </section>
  );
}

export async function Compliance({ withQhse }: { withQhse?: boolean }) {
  const { credentials, qhse } = await getSite();
  return (
    <section className="section">
      <div className="wrap">
        <Reveal><Heading kicker="Licensed. Compliant. Safe." title={<>Why clients <em>choose us.</em></>} lead="Every project runs under documented quality, health, safety and environment controls — backed by the registrations public clients require." /></Reveal>
        <ul className="creds">
          {credentials.map((c, k) => (
            <Reveal as="li" key={c.title} delay={k * 0.08} className="cred">
              <span className="cred-ic"><Icon name={c.icon} size={26} /></span>
              <small>{c.title}</small>
              <strong>{c.big}</strong>
              <span>{c.note}</span>
              <em>{c.sub}</em>
            </Reveal>
          ))}
        </ul>
        {withQhse && (
          <ul className="qhse">
            {qhse.map((q, k) => (
              <Reveal as="li" key={q.title} delay={(k % 4) * 0.06}>
                <Icon name={q.icon} size={26} />
                <h3>{q.title}</h3>
                <p>{q.desc}</p>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export async function Process() {
  const { process: steps } = await getSite();
  return (
    <section className="section alt">
      <div className="wrap">
        <Reveal><Heading kicker="How we work" title={<>A clear path from <em>plan to handover.</em></>} /></Reveal>
        <ol className="steps">
          {steps.map((s, k) => (
            <Reveal as="li" key={s.no} delay={k * 0.08}>
              <b>{s.no}</b>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export async function CtaBand() {
  const { company } = await getSite();
  return (
    <section className="cta-band">
      <div className="wrap cta-in">
        <div><h2>Have a project in mind?</h2><p>Tell us what you’re planning — we’ll reply with practical next steps.</p></div>
        <div className="cta-btns">
          <Link className="btn btn-dark btn-lg" href="/contact">Request a quote <ArrowRight size={18} aria-hidden="true" /></Link>
          <a className="btn btn-outline btn-lg" href={company.phoneHref}><Phone size={17} aria-hidden="true" /> {company.phone}</a>
        </div>
      </div>
    </section>
  );
}

export async function ContactInfo() {
  const { company } = await getSite();
  const whatsappLink = (t?: string) => wa(company.whatsappNumber, t);
  return (
    <>
      <ul className="info">
        <li><Phone size={20} aria-hidden="true" /><div><small>Call or WhatsApp</small><a href={company.phoneHref}>{company.phone}</a></div></li>
        <li><MapPin size={20} aria-hidden="true" /><div><small>Head office</small><a href={mapsLink} target="_blank" rel="noreferrer">{company.address} <ArrowUpRight size={14} aria-hidden="true" /></a></div></li>
      </ul>
      <a className="btn btn-wa btn-lg" href={whatsappLink(`Hello ${company.name}, I'd like to discuss a project.`)} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowRight size={18} aria-hidden="true" /></a>
    </>
  );
}
