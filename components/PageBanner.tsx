import Link from 'next/link';

export function PageBanner({ title, lead, crumb, image }: { title: React.ReactNode; lead: string; crumb: string; image?: string }) {
  return (
    <section className="banner" style={image ? ({ '--bn': `url(${image})` } as React.CSSProperties) : undefined}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">{crumb}</span></nav>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}
