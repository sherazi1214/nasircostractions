import Image from 'next/image';
import Link from 'next/link';
import { getSite } from '@/lib/site';

export async function Footer() {
  const { company, nav } = await getSite();
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <Image src="/images/logo-light.png" alt={company.name} width={859} height={481} sizes="170px" className="foot-logo" />
          <p>{company.tagline}. PEC-licensed construction, finishing and fabrication across Pakistan.</p>
        </div>
        <nav aria-label="Footer"><h4>Explore</h4>{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
        <div><h4>Registrations</h4><p>PEC Licence {company.pecLicense}</p><p>FBR NTN {company.ntn}</p><p>PRA registered</p></div>
        <div><h4>Contact</h4><a href={company.phoneHref}>{company.phone}</a><p>{company.address}</p></div>
      </div>
      <div className="wrap foot-bottom"><span>© {new Date().getFullYear()} {company.name} All rights reserved.</span><a href="#main">Back to top ↑</a></div>
    </footer>
  );
}
