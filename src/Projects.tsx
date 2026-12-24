import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { projects, techOf, type Project } from './data';
import Pattern from './Pattern';
import { openStudy } from './CaseStudy';
import Shot from './Shot';
import { useNarrow } from './useNarrow';
import { studies } from './studies';
import { Logo, Tech } from './Tech';

const counts = new Map<string, number>();
projects.forEach(p => techOf(p).forEach(t => counts.set(t, (counts.get(t) ?? 0) + 1)));
const picks = ['MCP', 'Claude', 'Laravel', 'Vue', 'TypeScript', 'PHP', 'WordPress', 'Elementor', 'Stripe', 'MySQL', 'JavaScript', 'Python', 'SQLite', 'GitHub Actions', 'Vercel'];

type Kind = NonNullable<Project['visual']>;
// Only animates while it is on screen
export function Visual({ kind }: { kind: Kind }) {
  const ref = useRef<HTMLDivElement>(null), seen = useInView(ref, { amount: .3 }), reduce = useReducedMotion();
  return <div className="vis" ref={ref}><Drawing key={String(seen)} kind={kind} still={!!reduce || !seen} /></div>;
}
function Drawing({ kind, still }: { kind: Kind; still: boolean }) {
  const loop = (d: number) => ({ duration: d, repeat: Infinity, ease: 'easeInOut' as const });
  if (kind === 'mcp') { const show = (from: number) => ({ animate: still ? {} : { opacity: [0, 0, 1, 1, 0] }, transition: { ...loop(8), times: [0, from, from + .05, .95, 1] } }); return (
    <svg viewBox="0 0 480 300" role="img" aria-label="An assistant is asked which site needs attention, runs a tool and answers with a table">
      <rect x="150" y="26" width="294" height="50" rx="10" fill="#fff" /><text x="170" y="57" style={{ fill: '#161513' }}>Which site needs me first?</text>
      <motion.g {...show(.1)}><rect x="36" y="94" width="196" height="40" rx="8" fill="#f0a80f" /><text x="54" y="120" style={{ fill: '#161513' }}>compare_sites</text></motion.g>
      {[0, 1, 2].map(i => <motion.g key={i} {...show(.24 + i * .1)}><path d={`M36 ${156 + i * 42}h408`} stroke="#5a554b" strokeWidth="2" /><text x="36" y={184 + i * 42}>{['Site A', 'Site B', 'Site C'][i]}</text><text x="444" y={184 + i * 42} textAnchor="end" style={{ fill: i === 1 ? '#f0a80f' : '#fff' }}>{['Nothing urgent', '2 to fix', '1 to watch'][i]}</text></motion.g>)}
    </svg>); }
  if (kind === 'agent') return (
    <svg viewBox="0 0 480 300" role="img" aria-label="An AI agent checking six websites one after another">
      {[0, 1, 2, 3, 4, 5].map(i => { const x = 40 + (i % 3) * 140, y = 40 + Math.floor(i / 3) * 120; return <g key={i}>
        <rect x={x} y={y} width="120" height="96" rx="8" fill="#38342e" /><path d={`M${x} ${y + 20}h120`} stroke="#1d1b18" strokeWidth="3" />
        <motion.g animate={still ? {} : { opacity: [0, 0, 1, 1, 0] }} transition={{ ...loop(7), times: [0, .06 + i * .12, .1 + i * .12, .94, 1] }}><rect x={x} y={y} width="120" height="96" rx="8" fill="#fff" /><path d={`M${x} ${y + 20}h120`} stroke="#d6d2ca" strokeWidth="3" /><path d={`M${x + 42} ${y + 58}l13 13 24-26`} fill="none" stroke="#1d1b18" strokeWidth="8" /></motion.g></g>; })}
      {!still && <motion.rect width="132" height="108" rx="13" fill="none" stroke="#f0a80f" strokeWidth="5" animate={{ x: [34, 34, 174, 174, 314, 314, 34, 34, 174, 174, 314, 314], y: [34, 34, 34, 34, 34, 34, 154, 154, 154, 154, 154, 154] }} transition={{ ...loop(7), times: [0, .08, .12, .2, .24, .32, .36, .44, .48, .56, .6, 1] }} />}
    </svg>);
  if (kind === 'journey') return (
    <svg viewBox="0 0 480 300" role="img" aria-label="Member journey: apply, approve, join, upgrade, renew">
      <path d="M60 230C110 230 100 150 150 150S190 220 240 220 280 110 330 110 370 70 420 70" fill="none" stroke="#f0a80f" strokeWidth="4" />
      {[[60, 230, 'Apply'], [150, 150, 'Approve'], [240, 220, 'Join'], [330, 110, 'Upgrade'], [420, 70, 'Renew']].map(([x, y, t]) => <g key={t}><circle cx={x} cy={y} r="13" fill="#fff" /><text x={x} y={t === 'Approve' || t === 'Upgrade' ? +y - 26 : +y + 38} textAnchor="middle">{t}</text></g>)}
      {!still && <motion.circle r="8" fill="#1d1b18" animate={{ cx: [60, 150, 240, 330, 420], cy: [230, 150, 220, 110, 70] }} transition={{ ...loop(6), repeatDelay: .6 }} />}
    </svg>);
  if (kind === 'scan') return (
    <svg viewBox="0 0 480 300" role="img" aria-label="A paper receipt being scanned into text">
      <path d="M70 40H220V250L205 240 190 250 175 240 160 250 145 240 130 250 115 240 100 250 85 240 70 250Z" fill="#fff" />
      {[70, 98, 126, 154, 200].map((y, i) => <g key={y}><path d={`M88 ${y}h${[60, 72, 50, 66, 44][i]}M176 ${y}h26`} stroke="#1d1b18" strokeWidth={i === 4 ? 9 : 6} /><motion.path d={`M270 ${y}h${[60, 72, 50, 66, 44][i]}M384 ${y}h36`} stroke={i === 4 ? '#f0a80f' : '#fff'} strokeWidth={i === 4 ? 9 : 6} animate={still ? {} : { opacity: [.15, .15, 1, 1, .15] }} transition={{ ...loop(5), times: [0, .1 + i * .08, .16 + i * .08, .92, 1] }} /></g>)}
      <motion.path d="M56 0H234" stroke="#f0a80f" strokeWidth="4" initial={{ y: 120 }} animate={still ? {} : { y: [44, 236, 236, 44] }} transition={{ ...loop(5), times: [0, .5, .92, 1] }} />
    </svg>);
  return (
    <div className="flip" role="img" aria-label="An invitation card turning between Gujarati and English"><motion.div animate={still ? {} : { rotateY: [0, 0, 180, 180, 360] }} transition={{ ...loop(7), times: [0, .35, .5, .85, 1] }}><b lang="gu">આમંત્રણ</b><b>Invitation</b></motion.div></div>);
}

function Card({ p, tech, wide, brief }: { p: Project; tech: string | null; wide: boolean; brief: boolean }) {
  const every = techOf(p), listed = brief && every.length > 7 ? [...every].sort((a, b) => +(b === tech) - +(a === tech)).slice(0, 6) : every;
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const still = useReducedMotion();
  return (
    <motion.article id={`project-${p.id}`} layout={!still} className={wide ? 'card big' : 'card'} initial={{ scale: .96 }} animate={{ scale: 1 }} exit={{ scale: .94, opacity: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 26 }}
      onPointerMove={e => { if (still || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - .5) * 9); rx.set(-((e.clientY - r.top) / r.height - .5) * 9); }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <motion.div className="art" style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}>{p.image ? <Shot file={p.image} sizes="(max-width:480px) 300px, (max-width:860px) 400px, 740px" alt={`${p.name} screen`} /> : <Visual kind={p.visual!} />}</motion.div>
      <div className="info"><h3>{p.name}</h3><p className="status">{p.status}</p><p>{p.text}</p>
        <ul className="techs">{listed.map(t => <Tech key={t} name={t} on={t === tech} />)}{listed.length < every.length && <li className="rest">and {every.length - listed.length} more</li>}</ul>
        {studies[p.id] && <button type="button" className="btn dark" onClick={() => openStudy(p.id)}>How I built it<span className="sr">: {p.name}</span></button>}
        {p.link && <a href={`https://${p.link}`} target="_blank" rel="noopener">Visit {p.link}</a>}</div>
    </motion.article>);
}

export default function Projects() {
  const narrow = useNarrow();
  const [tech, setTech] = useState<string | null>(null);
  useEffect(() => { const f = (e: Event) => setTech((e as CustomEvent<string>).detail); addEventListener('tech', f); return () => removeEventListener('tech', f); }, []);
  const [all, setAll] = useState(false);
  const match = projects.filter(p => !tech || techOf(p).includes(tech));
  const shown = tech || all || narrow ? match : match.slice(0, 4);
  return (
    <section id="projects" className="band light"><Pattern /><div className="wrap">
      <h2>Pick a technology, see what I built with it</h2>
      <div className="filter" role="group" aria-label="Filter projects by technology">
        <button type="button" aria-pressed={!tech} onClick={() => setTech(null)}>All projects</button>
        {tech && !picks.includes(tech) && <button type="button" aria-pressed onClick={() => setTech(null)}><Logo name={tech} />{tech}<span>{counts.get(tech)}</span></button>}
        {picks.map(t => <button type="button" key={t} aria-pressed={tech === t} onClick={() => setTech(tech === t ? null : t)}><Logo name={t} />{t}<span>{counts.get(t)}</span></button>)}
      </div>
      <p className="sr" role="status">{shown.length} projects shown</p>
      <div className="cards"><AnimatePresence mode="popLayout">{shown.map(p => <Card key={p.id} p={p} tech={tech} brief={narrow} wide={!narrow && (p.id === 'involeaf' || shown.length === 1)} />)}</AnimatePresence></div>
      {!tech && !narrow && <button type="button" className="btn dark more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${projects.length} projects`}</button>}
      <p className="also">Also live: <a href="https://prayoshaaccounting.com" target="_blank" rel="noopener">Prayosha Accounting</a>, a site for an Edmonton accounting firm. InvoLeaf screens show demo data.</p>
    </div></section>);
}
