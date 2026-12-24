import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import Pattern from './Pattern';
import Skills from './Skills';

function Count({ to, plus, children }: { to: number; plus?: boolean; children: string }) {
  const ref = useRef<HTMLParagraphElement>(null), seen = useInView(ref, { once: true, amount: .8 }), still = useReducedMotion(), [n, setN] = useState(to);
  useEffect(() => { if (!seen || still) return; const c = animate(0, to, { duration: 1.3, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) }); return () => c.stop(); }, [seen, still, to]);
  return <p className="nums" ref={ref}><b>{n}{plus && '+'}</b>{children}</p>;
}
const jobs = [
  ['Fabled Solutions', 'Full stack developer, 2020 to present', 'Joined as a WordPress developer, when the company was called PDERAS. I build plugins, themes and online stores, and lead client communication and training.'],
  ['AagnaTech', 'Independent developer, current', 'I build sites for Edmonton businesses and look after five WordPress sites, with an AI agent handling the updates.'],
  ['Big Surge', 'Web development', 'Led a small development team and ran SEO audits.'],
  ['CNB Computers', 'IT', 'Computer imaging, asset tracking and warranty returns.'],
  ['Education', 'Sheridan College, Gujarat Technological University', 'A Sheridan diploma and a B.E. in Information Technology. Claude developer certification in progress.'],
];
const Jobs = () => <div className="jobs"><motion.i className="trace" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.1, ease: 'easeOut' }} /><ol>{jobs.map(([a, b, c], i) => <li key={a}><motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: i * .18 }} /><div><h3>{a}</h3><p className="status">{b}</p></div><p>{c}</p></li>)}</ol></div>;

const tabs = ['Skills and tools', 'Experience'];
export default function About() {
  const ref = useRef<HTMLElement>(null), still = useReducedMotion(), [tab, setTab] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const turn = useSpring(useTransform(scrollYProgress, [0, .4, 1], [-64, -22, 34]), { stiffness: 70, damping: 18 });
  useEffect(() => { const f = (e: Event) => setTab((e as CustomEvent<number>).detail); addEventListener('tab', f); return () => removeEventListener('tab', f); }, []);
  return (
    <section id="about" className="band plum" ref={ref}><Pattern /><div className="wrap">
      <div className="about"><div><h2>About me</h2><p className="story">I started in WordPress and grew into full stack work. Now I take projects from planning to launch, talk with clients directly, and build AI agents that handle the repeat work.</p></div>
        <div className="solid" aria-hidden="true"><motion.div style={{ rotateY: still ? -28 : turn, rotateX: -8 }}>
          {Array.from({ length: 12 }, (_, i) => { const face = i === 11 || i === 0; return <svg key={i} viewBox="0 0 104 100" style={{ transform: `translateZ(${(i - 6) * 3}px)` }}><path d="M8 8H22L46 58V8H60V92H46L22 42V92H8Z" fill={face ? '#fff' : '#8f897c'} /><path d="M66 8H70A25 25 0 0 1 70 58H66V44H70A11 11 0 0 0 70 22H66Z" fill={face ? '#f0a80f' : '#a87300'} /></svg>; })}
        </motion.div></div>
        <div className="counts"><Count to={7}>years or so on the web</Count><Count to={30} plus>website projects</Count><Count to={50} plus>clients supported</Count></div></div>
      <div className="flows" role="group" aria-label="Show skills or experience">{tabs.map((t, i) => <button key={t} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>{t}{tab === i && <motion.i layoutId="tab" />}</button>)}</div>
      {tab ? <Jobs /> : <Skills />}
    </div></section>);
}
