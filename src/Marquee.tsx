import { useState } from 'react';
import Pattern from './Pattern';
import { Logo } from './Tech';
const rows = [
  ['Laravel', 'Vue', 'TypeScript', 'PHP', 'WordPress', 'Tailwind CSS', 'MySQL', 'Stripe', 'Inertia', 'JavaScript', 'React'],
  ['Python', 'GitHub Actions', 'Claude', 'MCP', 'Elementor', 'Vite', 'Claude Code', 'SQLite', 'Shopify', 'Vitest', 'Vercel', 'Git', 'Apps Script'],
];
export default function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div role="group" className={paused ? 'marquee paused' : 'marquee'} aria-label="Technologies I use">
      <Pattern kind="arc" />
      {rows.map((r, n) => <div className="reel" key={n}>{[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1}>{r.map(t => <li key={t}><Logo name={t} />{t}</li>)}</ul>)}</div>)}
      <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}<span className="sr"> scrolling logos</span></button>
    </div>);
}
