import { getSite } from '@/lib/site';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Heading } from '@/components/Heading';
import { PageBanner } from '@/components/PageBanner';
import { Reveal } from '@/components/Reveal';
import { ContactInfo } from '@/components/Sections';

export const metadata: Metadata = { title: 'Contact', description: 'Request a free consultation. Call or WhatsApp +92 321 8556178 or visit our Islamabad head office.' };

export const dynamic = 'force-dynamic';

export default async function Page() {
  const { banners, company, serviceOptions } = await getSite();
  return (
    <main id="main">
      <PageBanner image={banners.contact} crumb="Contact" title={<>Let’s talk about <em>your project.</em></>} lead="We usually reply within one working day." />
      <section className="section dark contact">
        <div className="wrap contact-grid">
          <Reveal>
            <Heading light kicker="Get in touch" title={<>Have a project <em>in mind?</em></>} lead="Tell us what you’re planning. We’ll come back with practical next steps." />
            <ContactInfo />
          </Reveal>
          <Reveal delay={0.1}><ContactForm company={company} serviceOptions={serviceOptions} /></Reveal>
        </div>
      </section>
    </main>
  );
}
