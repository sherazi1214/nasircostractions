import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/instrument-sans';
import './globals.css';
import { company } from '@/lib/content';
import { getSite } from '@/lib/site';
import { siteUrl } from '@/lib/url';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFab } from '@/components/WhatsAppFab';

const title = 'Nasir Hayat Construction Co. | PEC-Licensed Contractor in Islamabad';
const description =
  'PEC C4-licensed construction, finishing, fit-out, MEP and fabrication contractor in Islamabad. PKR 722M+ of public-sector work delivered for PTV. Request a free consultation.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s | Nasir Hayat Construction Co.' },
  description,
  keywords: ['construction company Islamabad', 'PEC licensed contractor', 'building finishing', 'interior fit-out', 'waterproofing', 'steel fabrication', 'Nasir Hayat Construction'],
  openGraph: { title, description, type: 'website', locale: 'en_PK', siteName: company.name, images: [{ url: '/images/hero-engineer.jpg', width: 1672, height: 941, alt: company.name }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/hero-engineer.jpg'] },
  
};

export const viewport: Viewport = { themeColor: '#07152d', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: company.name,
  slogan: company.tagline,
  foundingDate: '2017-05-23',
  telephone: company.phone,
  taxID: company.ntn,
  address: { '@type': 'PostalAddress', streetAddress: '4th Floor, Comsats Technology Park, Shahrah-e-Jamhuriyat, G-5/2', addressLocality: 'Islamabad', addressCountry: 'PK' },
  areaServed: 'Pakistan',
  description
};

export const dynamic = 'force-dynamic';

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const site = await getSite();
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header company={site.company} nav={site.nav} />
        {children}
        <Footer />
        <WhatsAppFab />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
