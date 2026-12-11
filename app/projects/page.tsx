import { getSite } from '@/lib/site';
import type { Metadata } from 'next';
import { PageBanner } from '@/components/PageBanner';
import { CtaBand, Projects } from '@/components/Sections';

export const metadata: Metadata = { title: 'Projects', description: 'PKR 722.93M of completed work orders for Pakistan Television Corporation in Islamabad, Mirpur and Quetta.' };

export const dynamic = 'force-dynamic';

export default async function Page() {
  const { banners } = await getSite();
  return (
    <main id="main">
      <PageBanner image={banners.projects} crumb="Projects" title={<>Work that’s <em>certified satisfactory.</em></>} lead="Verified by the employer’s performance certificate — every work order completed at 100%." />
      <Projects />
      <CtaBand />
    </main>
  );
}
