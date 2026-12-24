import { useRef, useState } from 'react';
import { motion, useAnimate, useReducedMotion } from 'motion/react';
import Pattern from './Pattern';

type State = 'idle' | 'moving' | 'ok' | 'bad' | 'unsupported';
const enc = new TextEncoder(), amount = 1695;
const body = (a: number) => enc.encode(JSON.stringify({ invoice: 'INV-00041', amount: a }));

export default function Demo() {
  const [tamper, setTamper] = useState(false), [state, setState] = useState<State>('idle'), [sent, setSent] = useState(amount), [sig, setSig] = useState('');
  const [scope, animate] = useAnimate<HTMLDivElement>(), still = useReducedMotion(), busy = useRef(false);
  async function send() {
    if (busy.current) return; busy.current = true; setState('moving'); setSent(amount);
    try {
      // A real HMAC SHA-256 check with a throwaway key, the same method the Laravel code above uses
      const key = await crypto.subtle.generateKey({ name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
      const s = await crypto.subtle.sign('HMAC', key, body(amount));
      setSig([...new Uint8Array(s)].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join(''));
      const got = tamper ? amount * 10 : amount;
      if (!still) { await animate('.packet', { left: '0%' }, { duration: 0 }); await animate('.packet', { left: '50%' }, { duration: .8, ease: 'easeInOut' }); }
      setSent(got);
      if (!still) { await animate('.packet', { rotate: tamper ? [0, -9, 9, -6, 0] : 0 }, { duration: .45 }); await animate('.packet', { left: '100%' }, { duration: .8, ease: 'easeInOut' }); }
      setState(await crypto.subtle.verify('HMAC', key, s, body(got)) ? 'ok' : 'bad');
    } catch { setState('unsupported'); }
    busy.current = false;
  }
  const changed = sent !== amount;
  return (
    <section id="demo" className="band gold"><Pattern kind="arc" /><div className="wrap">
      <div className="demohead"><h2>Try to fake a payment</h2><p className="lead">Turn on tampering and send it. The app checks the message’s signature, just as InvoLeaf does with Stripe. The check is real and runs in your browser. No money moves.</p></div>
      <div className={`track ${state}`} ref={scope}>
        <div className="node"><b>Stripe</b><span>signs the message</span></div>
        <div className="lane"><div className="packet"><motion.div className={changed ? 'chip bad' : 'chip'} animate={{ scale: state === 'ok' ? [1, 1.15, 1] : 1 }}><b>${sent.toLocaleString('en-CA')}</b><span>{sig ? sig : 'not signed yet'}</span></motion.div></div></div>
        <div className="node app"><b>InvoLeaf</b><span role="status">{{ idle: 'waiting', moving: 'waiting', ok: '✓ Match. Invoice paid.', bad: '✕ No match. Refused.', unsupported: 'Needs https to run' }[state]}</span></div>
      </div>
      <div className="row"><button type="button" className="btn dark" onClick={send}>Send payment</button>
        <label className="switch" htmlFor="tamper"><input id="tamper" type="checkbox" role="switch" checked={tamper} onChange={e => setTamper(e.target.checked)} /><i />Change the amount on the way</label></div>
    </div></section>);
}
