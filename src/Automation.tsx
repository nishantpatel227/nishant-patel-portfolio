import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import Pattern from './Pattern';
import { useNarrow } from './useNarrow';
import { Tech } from './Tech';

interface Flow { name: string; text: string; tech: string[]; steps: [string, string][] }
// Every step and number here comes from real runs, schedules or pipelines
const flows: Flow[] = [
  { name: 'Automatic releases', tech: ['GitHub Actions', 'Playwright', 'MySQL', 'Hostinger'],
    text: 'I set up one path for every InvoLeaf release. If one step fails, nothing goes out.',
    steps: [['Push', 'New code arrives'], ['Test', 'PHP, TypeScript and browser'], ['Build', 'The exact tested version'], ['Back up', 'Database saved'], ['Deploy', 'Files and database updated'], ['Verify', 'Site answers as expected']] },
  { name: 'Recurring invoices', tech: ['Laravel', 'Stripe'],
    text: 'Scheduled Laravel jobs create InvoLeaf’s invoices, chase late ones and record payments, so nobody has to remember.',
    steps: [['6:00 am', 'Repeat invoices created'], ['6:05 am', 'Repeat expenses added'], ['9:00 am', 'Reminders sent'], ['Paid', 'Client pays with Stripe'], ['Verified', 'Signature checked'], ['Receipt', 'PDF sent by itself']] },
  { name: 'Website care', tech: ['WordPress', 'Claude', 'Hostinger'],
    text: 'I set up an AI agent for routine updates on the sites I manage. It follows set steps, and decisions come to me. This replays the 14 December run.',
    steps: [['Back up', '6 sites checked, backups first'], ['Update', '37 updates applied'], ['Test', 'Load check after each step'], ['Scan', '0 known vulnerabilities left'], ['Report', '3 client reports written'], ['Decide', '1 item needed me']] },
  { name: 'Coding with AI', tech: ['Claude Code', 'GitHub Actions'],
    text: 'AI is one of my tools, like my editor or my tests. I plan the work, check the result and stand behind what ships.',
    steps: [['Plan', 'I set the design and limits'], ['Build', 'I code, with AI assisting'], ['Check', 'Types, style and analysis'], ['Test', '200+ automated tests'], ['Review', 'I read the change'], ['Merge', 'Only then does it ship']] },
];
const skills: [string, string][] = [
  ['Prompt engineering', 'Clear goals, examples and limits, so the answers can be used and checked.'],
  ['Claude skills', 'Reusable instructions for jobs that come up again and again.'],
  ['Code generation', 'Useful for first drafts and test cases. I review the code before it ships.'],
  ['Content and reports', 'Turns real check results into a clear report for the client.'],
  ['AI agents', 'They follow the steps I define and stop when I need to decide.'],
  ['MCP servers', 'Tools I build in TypeScript, so an assistant can check real data.'],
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
  const w = 1200, h = 400;
  const spot = (i: number): [number, number] => [100 + i * 200, i % 2 ? 290 : 110];
  const edge = (i: number) => { const [a, b] = spot(i), [c, d] = spot(i + 1); return `M${a} ${b}C${a + 110} ${b} ${c - 110} ${d} ${c} ${d}`; };
  return (
    <section id="ai" className="band light tint"><Pattern /><div className="wrap">
      <div className="demohead"><h2>How I use AI and automation</h2><p className="lead">I’m a developer first. Automation takes the repetitive jobs, and I decide what ships. Pick an example.</p></div>
      <div className="flows" role="group" aria-label="Choose a workflow">{flows.map((x, i) => <button key={x.name} type="button" aria-pressed={i === at} onClick={() => start(i)}>{x.name}{i === at && <motion.i layoutId="flow" />}</button>)}</div>
      <div className="canvas" ref={box}>
        {!narrow && <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">{f.steps.slice(1).map((_, i) => <g key={`${run}-${i}`}>
          <path d={edge(i)} className="wire" />
          <motion.path d={edge(i)} className="live" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: shown > i + 1 || (shown === i + 1 && !still) ? 1 : 0, opacity: shown > i ? 1 : 0 }} transition={{ duration: still ? 0 : .7 }} />
          {!still && seen && step >= n && <circle r="6" fill="#fff"><animateMotion dur="1.8s" begin={`${i * .3}s`} repeatCount="indefinite" path={edge(i)} /></circle>}
        </g>)}</svg>}
        <ol>{f.steps.map(([a, b], i) => <motion.li key={`${at}-${i}`} className={shown > i ? 'step done' : shown === i ? 'step busy' : 'step'} style={{ left: `${spot(i)[0] / w * 100}%`, top: `${spot(i)[1] / h * 100}%` }}>
          <b>{a}<span aria-hidden="true">{shown > i ? '✓' : ''}</span></b>{b}</motion.li>)}</ol>
      </div>
      <div className="flowfoot"><p>{f.text}</p><ul className="techs">{f.tech.map(t => <Tech key={t} name={t} />)}</ul>{!still && <button type="button" className="btn outline" onClick={() => start(at)}>Run it again</button>}</div>
      <h3 className="aih">AI tools I work with</h3>
      <dl className="ais">{skills.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      <p className="sr" role="status">{shown >= n ? `${f.name}: all ${n} steps finished` : ''}</p>
    </div></section>);
}
