import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { projects, techOf } from './data';
import { studies } from './studies';
import { openStudy } from './CaseStudy';
import { Logo } from './Tech';

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
type Item = { name: string; kind: string; run: () => void };
const items: Item[] = [
  { name: 'AI and automation', kind: 'Section', run: () => go('ai') },
  ...['Prompt engineering', 'Claude skills', 'Code generation', 'Content and reports'].map(name => ({ name, kind: 'AI skill', run: () => document.querySelector('.ais')?.scrollIntoView({ block: 'center' }) })),
  { name: 'Projects', kind: 'Section', run: () => go('projects') },
  { name: 'About me', kind: 'Section', run: () => go('about') },
  { name: 'Skills and tools', kind: 'About', run: () => { dispatchEvent(new CustomEvent('tab', { detail: 0 })); go('about'); } },
  { name: 'Experience', kind: 'About', run: () => { dispatchEvent(new CustomEvent('tab', { detail: 1 })); go('about'); } },
  { name: 'Contact', kind: 'Section', run: () => go('contact') },
  { name: 'Payment demo', kind: 'Inside InvoLeaf', run: () => { openStudy('involeaf'); setTimeout(() => go('demo'), 500); } },
  ...projects.map(p => ({ name: p.name, kind: studies[p.id] ? 'Case study' : 'Project', run: () => { if (studies[p.id]) openStudy(p.id); else go(`project-${p.id}`); } })),
  ...[...new Set(projects.flatMap(techOf))].map(t => ({ name: t, kind: 'Projects using it', run: () => { dispatchEvent(new CustomEvent('tech', { detail: t })); go('projects'); } })),
];

export default function Search() {
  const ref = useRef<HTMLDialogElement>(null), [q, setQ] = useState(''), [at, setAt] = useState(0);
  const found = useMemo(() => { const s = q.trim().toLowerCase(); return s ? items.filter(i => i.name.toLowerCase().includes(s)) : items.slice(0, 11 + projects.length); }, [q]);
  const open = () => { if (document.querySelector('dialog[open]')) return; setQ(''); setAt(0); ref.current!.showModal(); };
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f); }, []);
  const pick = (i?: Item) => { if (!i) return; ref.current!.close(); requestAnimationFrame(i.run); };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); pick(found[at]); return; }
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (!d || !found.length) return;
    e.preventDefault(); const n = (at + d + found.length) % found.length; setAt(n); document.getElementById(`hit-${n}`)?.scrollIntoView({ block: 'nearest' });
  };
  return (<>
    <button type="button" className="find" onClick={open} aria-label="Search this site"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg></button>
    <dialog ref={ref} className="search" aria-label="Search this site" onClick={e => { if (e.target === ref.current) ref.current!.close(); }}>
      <div><input type="text" role="combobox" aria-expanded="true" aria-controls="hits" aria-activedescendant={found.length ? `hit-${at}` : undefined} aria-label="Search projects, skills and sections" placeholder="Try Laravel, Vue or Stripe" autoComplete="off" autoFocus value={q} onChange={e => { setQ(e.target.value); setAt(0); }} onKeyDown={key} />
        <ul id="hits" role="listbox" aria-label="Results">{found.map((i, n) => <li key={i.kind + i.name} id={`hit-${n}`} role="option" aria-selected={n === at} onPointerMove={() => setAt(n)} onClick={() => pick(i)}><Logo name={i.name} /><b>{i.name}</b><span>{i.kind}</span></li>)}</ul>
        {!found.length && <p>Nothing matches “{q}”. Try a technology or a project name.</p>}</div>
    </dialog></>);
}
