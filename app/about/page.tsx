import { getSite } from '@/lib/site';
import type { Metadata } from 'next';
import { PageBanner } from '@/components/PageBanner';
import { About, Compliance, CtaBand, Process, Sectors } from '@/components/Sections';

export const metadata: Metadata = { title: 'About Us', description: 'Islamabad-based, PEC C4-licensed construction firm delivering dependable building, finishing and fit-out works since 2017.' };

export const dynamic = 'force-dynamic';

export default async function Page() {
  const { banners } = await getSite();
  return (
    <main id="main">
      <PageBanner image={banners.about} crumb="About" title={<>Building with <em>honesty</em> and discipline.</>} lead="Since 2017 we have delivered dependable, detail-driven works for public and private clients across Pakistan." />
      <About full />
      <Sectors alt />
      <Compliance withQhse />
      <Process />
      <CtaBand />
    </main>
  );
}
