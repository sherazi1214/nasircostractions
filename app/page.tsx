import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { Gallery } from '@/components/Gallery';
import { Heading } from '@/components/Heading';
import { Reveal } from '@/components/Reveal';
import { About, Compliance, CtaBand, Projects, ServicesGrid, Stats } from '@/components/Sections';

import { getSite } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { slides, company, gallery } = await getSite();
  return (
    <main id="main">
      <Hero slides={slides} company={company} />
      <Stats />
      <About />
      <ServicesGrid showLink />
      <Projects limit={2} showLink />
      <section className="section">
        <div className="wrap">
          <Reveal><Heading kicker="Our work" title={<>Finishes that <em>speak for themselves.</em></>} /></Reveal>
          <Gallery gallery={gallery} limit={6} />
          <div className="center"><Link className="btn btn-dark" href="/gallery">View full gallery <ArrowRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <Compliance />
      <CtaBand />
    </main>
  );
}
