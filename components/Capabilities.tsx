'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
type Caps = { construction: string[]; fabrication: string[] };

const tabs = [
  { key: 'construction', label: 'Construction & Engineering' },
  { key: 'fabrication', label: 'Fabrication' }
] as const;

export function Capabilities({ capabilities }: { capabilities: Caps }) {
  const [tab, setTab] = useState<(typeof tabs)[number]['key']>('construction');
  const [more, setMore] = useState(false);
  const list = capabilities[tab];
  return (
    <div className="caps">
      <div className="caps-head">
        <h3>Full capability list</h3>
        <div className="tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t.key} role="tab" aria-selected={tab === t.key} className={tab === t.key ? 'on' : ''}
              onClick={() => { setTab(t.key); setMore(false); }}>
              {t.label} <small>{capabilities[t.key].length}</small>
            </button>
          ))}
        </div>
      </div>
      <ul className={`chips${more ? ' open' : ''}`}>
        {list.map((c) => <li key={c}>{c}</li>)}
      </ul>
      <button className="more" onClick={() => setMore(!more)} aria-expanded={more}>
        {more ? 'Show less' : `Show all ${list.length}`} <ChevronDown size={16} aria-hidden="true" className={more ? 'flip' : ''} />
      </button>
    </div>
  );
}
