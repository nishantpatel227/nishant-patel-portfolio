import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Pattern from './Pattern';
const mail = 'nishantpatel121@gmail.com';
const asks: [string, string, string][] = [
  ['I’m hiring', 'A role you may like', 'Hi Nishant,\n\nI saw your portfolio and I’m hiring for a role that fits your full stack and AI work. Are you free for a call this week?'],
  ['I need a web app', 'A web app project', 'Hi Nishant,\n\nI saw your portfolio and I need a web app for my business. Can we talk about what it should do and how long it would take?'],
  ['I want to automate work', 'Automating some work', 'Hi Nishant,\n\nMy team repeats the same work every week and I’d like to automate it. Can we go through it together?'],
  ['My website needs care', 'Website care', 'Hi Nishant,\n\nMy website needs updates and regular care. Can you take a look and tell me what it needs?'],
];
export default function Contact() {
  const [at, setAt] = useState(0), [text, setText] = useState(asks[0][2]), [note, setNote] = useState(''), still = useReducedMotion();
  const copy = async (v: string, ok: string) => { try { await navigator.clipboard.writeText(v); setNote(ok); } catch { setNote('Copying is blocked here. Select the text to copy it.'); } };
  return (
    <section id="contact" className="band light end"><Pattern /><div className="wrap">
      <h2>Tell me what you need</h2>
      <div className="reach"><div>
        <div className="asks" role="group" aria-label="What is this about?">{asks.map(([a, , m], i) => <button type="button" key={a} aria-pressed={i === at} onClick={() => { setAt(i); setText(m); setNote(''); }}>{a}</button>)}</div>
        <p className="lead">Pick one and the message starts itself. Change anything you like, then send it from your own email.</p>
        <a className="mail" href={`mailto:${mail}`}>{mail}</a>
      </div>
        <motion.div className="letter" key={at} initial={still ? false : { rotateX: -16, y: 26 }} animate={{ rotateX: 0, y: 0 }} transition={{ type: 'spring', stiffness: 150, damping: 15 }}>
          <label htmlFor="message">Your message</label><textarea id="message" rows={8} value={text} onChange={e => setText(e.target.value)} />
          <div className="row"><a className="btn dark" href={`mailto:${mail}?subject=${encodeURIComponent(asks[at][1])}&body=${encodeURIComponent(text)}`}>Open in email</a><button type="button" className="btn pale" onClick={() => copy(text, 'Message copied')}>Copy message</button><button type="button" className="btn pale" onClick={() => copy(mail, 'Email address copied')}>Copy address</button></div>
          <p role="status">{note}</p>
        </motion.div></div>
    </div></section>);
}
