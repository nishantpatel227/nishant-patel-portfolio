import { useRef, useState } from 'react';
import type React from 'react';
import { motion, useInView } from 'motion/react';
import { Logo, Tech } from './Tech';

const keys: [string, string][] = [
  ['Laravel', 'Runs InvoLeaf: taxes, team permissions, queued emails and scheduled invoices.'],
  ['Vue', 'Every InvoLeaf screen, including the live invoice preview.'],
  ['TypeScript', 'Typed front end code, with invoice totals tested against the server.'],
  ['PHP', 'Laravel apps, plus custom WordPress plugins and themes.'],
  ['WordPress', 'Client sites, a membership portal, and upkeep for five live sites.'],
  ['JavaScript', 'An offline budget app and an animated two-language invitation.'],
  ['Tailwind CSS', 'All of InvoLeaf’s styling.'],
  ['Inertia', 'Connects Laravel to Vue without a separate API.'],
  ['MySQL', 'InvoLeaf’s database, backed up before every release.'],
  ['Stripe', 'Checkout, signed payment messages, subscriptions and plan changes.'],
  ['Elementor', 'Pages that clients can edit themselves.'],
  ['Python', 'The local server and backup checks behind the family budget app.'],
  ['SQLite', 'Storage for the family budget app.'],
  ['Vite', 'Builds InvoLeaf’s front end, and this site.'],
  ['Vitest', 'Tests InvoLeaf’s TypeScript.'],
  ['GitHub Actions', 'Tests every InvoLeaf change, then deploys it.'],
  ['Git', 'Version control on every app I build.'],
  ['HTML', 'Pages built phone first.'],
  ['CSS', 'Layout, motion and the 3D on this page.'],
  ['React', 'This site.'],
  ['Claude', 'Runs my website care agent and helps with daily development. Certification in progress.'],
  ['MCP', 'My WordPress care server gives an assistant tools to check sites and write reports.'],
  ['Vercel', 'Hosts the wedding invitation and deploys each change.'],
  ['Apps Script', 'Saves invitation replies to a Google Sheet.'],
  ['Shopify', 'Online stores.'],
];
const groups: [string, string[]][] = [
  ['AI', ['Prompt engineering', 'Claude', 'Claude Code', 'Claude skills', 'Code generation', 'Content generation', 'AI agents', 'MCP']],
  ['Front end', ['Vue', 'React', 'TypeScript', 'JavaScript', 'Inertia', 'Tailwind CSS', 'HTML', 'CSS']],
  ['Back end', ['Laravel', 'PHP', 'Python', 'Apps Script']],
  ['Data and payments', ['MySQL', 'SQLite', 'SQL', 'Stripe']],
  ['Sites and stores', ['WordPress', 'Elementor', 'ACF Pro', 'Shopify', 'SEO and SEM']],
  ['Testing and delivery', ['Pest', 'Playwright', 'Vitest', 'Git', 'GitHub Actions', 'Vercel']],
  ['IT support', ['Windows', 'Active Directory', 'SCCM', 'Microsoft 365', 'ITSM ticketing']],
];

export default function Skills() {
  const [at, setAt] = useState(0), board = useRef<HTMLDivElement>(null), live = useInView(board);
  const [name, note] = keys[at];
  return (
    <>
      <div className="keys">
        <div className="say"><p className="lead">Press a key to see where I’ve used it.</p>
          <div className="now" role="status"><motion.div key={name} initial={{ x: -24 }} animate={{ x: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }}><Logo name={name} /><h3>{name}</h3><p>{note}</p></motion.div></div></div>
        <div className="desk"><div ref={board} className={live ? 'board live' : 'board'}>{keys.map(([k], i) =>
          <button key={k} type="button" aria-label={k} aria-pressed={i === at} onClick={() => setAt(i)} style={{ '--d': `${(i % 5 + Math.floor(i / 5)) * .16}s` } as React.CSSProperties}><span><Logo name={k} /></span></button>)}</div></div>
      </div>
      <details><summary>See the full list</summary><dl className="groups">{groups.map(([g, list]) => <div key={g}><dt>{g}</dt><dd><ul className="techs">{list.map(t => <Tech key={t} name={t} on={t === name} />)}</ul></dd></div>)}</dl></details>
    </>);
}
