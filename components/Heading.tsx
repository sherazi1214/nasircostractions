export function Heading({ title, lead, light }: { kicker?: string; title: React.ReactNode; lead?: string; light?: boolean }) {
  return (
    <div className={`heading${light ? ' light' : ''}`}>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
