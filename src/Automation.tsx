import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import Pattern from './Pattern';
import { useNarrow } from './useNarrow';
import { Tech } from './Tech';

interface Flow { name: string; text: string; tech: string[]; steps: [string, string][] }
// Every step and number here comes from real runs, schedules or pipelines
const flows: Flow[] = [
  { name: 'AI website care', tech: ['Claude', 'WordPress', 'Hostinger'],
    text: 'An AI agent does the upkeep on the sites I manage, then hands me whatever needs a person. This replays the 14 December run.',
    steps: [['Back up', '6 sites checked, backups first'], ['Update', '37 updates applied'], ['Test', 'Load check after each step'], ['Scan', '0 known vulnerabilities left'], ['Report', '3 client reports written'], ['Ask me', '1 item needed a person']] },
  { name: 'Building with AI', tech: ['Claude Code', 'GitHub Actions'],
    text: 'How I ship faster without lowering the bar. AI drafts, automated tests check, and I decide what goes in.',
    steps: [['Plan', 'I set the goal and limits'], ['Draft', 'Claude writes code and tests'], ['Check', 'Types, style and analysis'], ['Test', '200+ automated tests'], ['Review', 'I read the change'], ['Merge', 'Only then does it ship']] },
  { name: 'Invoices on repeat', tech: ['Laravel', 'Stripe'],
    text: 'InvoLeaf’s daily jobs create invoices, chase late ones and record payments, so nobody has to remember.',
    steps: [['6:00 am', 'Repeat invoices created'], ['6:05 am', 'Repeat expenses added'], ['9:00 am', 'Reminders sent'], ['Paid', 'Client pays with Stripe'], ['Verified', 'Signature checked'], ['Receipt', 'PDF sent by itself']] },
  { name: 'Hands-off releases', tech: ['GitHub Actions', 'Playwright', 'MySQL', 'Hostinger'],
    text: 'Every InvoLeaf release follows the same path. If one step fails, nothing goes out.',
    steps: [['Push', 'New code arrives'], ['Test', 'PHP, TypeScript and browser'], ['Build', 'The exact tested version'], ['Back up', 'Database saved'], ['Deploy', 'Files and database updated'], ['Verify', 'Site answers as expected']] },
];
const skills: [string, string][] = [
  ['Prompt engineering', 'Clear goals, examples and limits, so the answers can be used and checked.'],
  ['Claude skills', 'Reusable instructions for jobs that come up again and again.'],
  ['Code generation', 'Claude Code drafts features and tests. I review before anything ships.'],
  ['Content and reports', 'AI turns real check results into reports a client can read.'],
  ['AI agents', 'They work through a long job step by step and stop when a person should decide.'],
  ['MCP servers', 'Safe tools that let an assistant do real work, not just talk about it.'],
];
export default function Automation() {
  const [at, setAt] = useState(0), [run, setRun] = useState(0), [step, setStep] = useState(0);
  const box = useRef<HTMLDivElement>(null), seen = useInView(box, { amount: .12 }), still = useReducedMotion(), narrow = useNarrow();
  const f = flows[at], n = f.steps.length, shown = still ? n : step;
  useEffect(() => {
    if (!seen || still || step >= n) return;
    const t = setTimeout(() => setStep(s => s + 1), step === 0 ? 450 : 800); return () => clearTimeout(t);
  }, [seen, still, step, n, run]);
  const start = (i: number) => { setAt(i); setStep(0); setRun(r => r + 1); };
  const [w, h] = narrow ? [360, 640] : [1200, 400];
  const spot = (i: number): [number, number] => narrow ? [i % 2 ? 252 : 108, 52 + i * 107] : [100 + i * 200, i % 2 ? 290 : 110];
  const edge = (i: number) => { const [a, b] = spot(i), [c, d] = spot(i + 1); return narrow ? `M${a} ${b}C${a} ${b + 60} ${c} ${d - 60} ${c} ${d}` : `M${a} ${b}C${a + 110} ${b} ${c - 110} ${d} ${c} ${d}`; };
  return (
    <section id="ai" className="band plum"><Pattern /><div className="wrap">
      <div className="demohead"><h2>AI automation that does the work</h2><p className="lead">I build AI agents, MCP servers and automated workflows. Pick one and watch it run.</p></div>
      <div className="flows" role="group" aria-label="Choose a workflow">{flows.map((x, i) => <button key={x.name} type="button" aria-pressed={i === at} onClick={() => start(i)}>{x.name}{i === at && <motion.i layoutId="flow" />}</button>)}</div>
      <div className="canvas" ref={box}>
        <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">{f.steps.slice(1).map((_, i) => <g key={`${run}-${i}`}>
          <path d={edge(i)} className="wire" />
          <motion.path d={edge(i)} className="live" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: shown > i + 1 || (shown === i + 1 && !still) ? 1 : 0, opacity: shown > i ? 1 : 0 }} transition={{ duration: still ? 0 : .7 }} />
          {!still && step >= n && <circle r="6" fill="#fff"><animateMotion dur="1.8s" begin={`${i * .3}s`} repeatCount="indefinite" path={edge(i)} /></circle>}
        </g>)}</svg>
        <ol>{f.steps.map(([a, b], i) => <motion.li key={`${at}-${i}`} className={shown > i ? 'step done' : shown === i ? 'step busy' : 'step'} style={{ left: `${spot(i)[0] / w * 100}%`, top: `${spot(i)[1] / h * 100}%` }}>
          <b>{a}<span aria-hidden="true">{shown > i ? '✓' : ''}</span></b>{b}</motion.li>)}</ol>
      </div>
      <div className="flowfoot"><p>{f.text}</p><ul className="techs">{f.tech.map(t => <Tech key={t} name={t} />)}</ul>{!still && <button type="button" className="btn line" onClick={() => start(at)}>Run it again</button>}</div>
      <h3 className="aih">What I do with AI</h3>
      <dl className="ais">{skills.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      <p className="sr" role="status">{shown >= n ? `${f.name}: all ${n} steps finished` : ''}</p>
    </div></section>);
}
