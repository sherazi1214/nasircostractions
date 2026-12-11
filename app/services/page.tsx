import { getSite } from '@/lib/site';
import type { Metadata } from 'next';
import { Capabilities } from '@/components/Capabilities';
import { PageBanner } from '@/components/PageBanner';
import { Reveal } from '@/components/Reveal';
import { CtaBand, ServicesGrid } from '@/components/Sections';

export const metadata: Metadata = { title: 'Services', description: 'Building construction, interior fit-out, renovation, MEP, waterproofing, steel fabrication, roads and solar by a PEC-licensed contractor in Islamabad.' };

export const dynamic = 'force-dynamic';

export default async function Page() {
  const { banners, capabilities } = await getSite();
  return (
    <main id="main">
      <PageBanner image={banners.services} crumb="Services" title={<>Construction, fit-out & <em>fabrication.</em></>} lead="One accountable team for civil, architectural, MEP and steel scopes — from groundwork to final handover." />
      <ServicesGrid alt={false} />
      <section className="section alt"><div className="wrap"><Reveal><Capabilities capabilities={capabilities} /></Reveal></div></section>
      <CtaBand />
    </main>
  );
}
