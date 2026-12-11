import { getSite } from '@/lib/site';
import type { Metadata } from 'next';
import { Gallery } from '@/components/Gallery';
import { PageBanner } from '@/components/PageBanner';
import { CtaBand } from '@/components/Sections';

export const metadata: Metadata = { title: 'Gallery', description: 'Photos of completed interiors, lounges, boardrooms, corridors and washrooms by Nasir Hayat Construction Co.' };

export const dynamic = 'force-dynamic';

export default async function Page() {
  const { banners, gallery } = await getSite();
  return (
    <main id="main">
      <PageBanner image={banners.gallery} crumb="Gallery" title={<>Finishes that <em>speak for themselves.</em></>} lead="A selection of completed interiors. Tap any photo to enlarge." />
      <section className="section"><div className="wrap"><Gallery gallery={gallery} /></div></section>
      <CtaBand />
    </main>
  );
}
