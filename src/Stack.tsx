import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import Marquee from './Marquee';
import Pattern from './Pattern';
import { layers } from './data';
import Shot from './Shot';
import { Tech } from './Tech';

const code = `public static function verify($payload, $header, $secret)
{
    // reject anything older than five minutes
    if (abs(time() - $timestamp) > $tolerance) {
        return false;
    }

    $expected = hash_hmac(
        'sha256', $timestamp.'.'.$payload, $secret
    );

    return hash_equals($expected, $sig);
}`;
const paint = (s: string) => s.split(/(\/\/.*|'[^']*'|\$\w+|\b(?:public|static|function|return|if|false)\b)/g).map((t, i) =>
  <span key={i} className={/^\/\//.test(t) ? 'c' : /^'/.test(t) ? 's' : /^\$/.test(t) ? 'v' : /^(public|static|function|return|if|false)$/.test(t) ? 'k' : ''}>{t}</span>);

function Face({ id }: { id: string }) {
  if (id === 'ui') return <Shot now file="involeaf-dashboard.webp" sizes="(max-width:860px) 300px, 720px" alt="InvoLeaf dashboard showing demo data" />;
  if (id === 'app') return <pre>{paint(code)}</pre>;
  if (id === 'pay') return <div className="pay"><b>$1,695.00</b><p>checkout.session.completed</p><ul><li>Signature checked</li><li>Payment recorded</li><li>PDF receipt queued</li></ul></div>;
  if (id === 'data') return <div className="tables">{[['teams', 'id', 'owner_id'], ['clients', 'id', 'team_id', 'email'], ['invoices', 'id', 'client_id', 'status'], ['invoice_items', 'invoice_id', 'rate'], ['payments', 'invoice_id', 'amount'], ['expenses', 'client_id', 'amount']].map(([n, ...f]) => <div key={n}><b>{n}</b>{f.map(x => <i key={x}>{x}</i>)}</div>)}</div>;
  return <ol className="pipe"><li>Style, types and static analysis</li><li>Unit and feature tests</li><li>Browser tests</li><li>Database backup</li><li>Release</li></ol>;
}

function Slab({ i, at, open }: { i: number; at: number; open: boolean }) {
  const l = layers[i], active = at === i + 1, gone = at > i + 1, gap = open ? 72 : 15;
  return (
    <motion.div className={`slab ${l.id}`} initial={{ z: (4 - i) * 15 + 420 + (4 - i) * 160, opacity: 1 }}
      animate={gone ? { z: 520, x: 260, y: -120, opacity: 0 } : { z: (2 - i) * gap + (at > 1 ? (at - 1) * 46 : 0) + (active ? 34 : 0), x: 0, y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 90, damping: 18, delay: at === 0 ? (4 - i) * 0.07 : 0 }}>
      {[1, 2, 3, 4, 5].map(n => <span key={n} className="edge" style={{ transform: `translateZ(${-n * 2.4}px)` }} />)}
      <div className="face"><Face id={l.id} /></div>
    </motion.div>
  );
}

const roles = ['Full stack developer', 'AI automation developer', 'Laravel and Vue developer', 'WordPress developer'];
function Roles() {
  const ref = useRef<HTMLParagraphElement>(null), seen = useInView(ref), still = useReducedMotion(), [i, setI] = useState(0);
  useEffect(() => { if (still || !seen) return; const t = setInterval(() => setI(n => (n + 1) % roles.length), 2800); return () => clearInterval(t); }, [still, seen]);
  return <p className="role" ref={ref}><span className="sr">Full stack and AI automation developer</span><span aria-hidden="true"><AnimatePresence mode="popLayout" initial={false}><motion.span key={i} initial={{ y: '105%' }} animate={{ y: 0 }} exit={{ y: '-105%' }} transition={{ type: 'spring', stiffness: 170, damping: 22 }}>{still ? 'Full stack and AI developer' : roles[i]}</motion.span></AnimatePresence></span></p>;
}

const Intro = () => (<>
  <h1>Nishant Patel</h1><Roles />
  <p className="lead">I build complete web apps, and the AI agents and automations that take care of the repeat work. About 7 years on the web, based in Edmonton.</p>
  <div className="row"><a className="btn" href="#ai">See my AI work</a><a className="btn line" href="#projects">Projects</a></div>
</>);

export default function Stack() {
  const box = useRef<HTMLDivElement>(null), seen = useInView(box), reduce = useReducedMotion(), [at, setAt] = useState(0), [open, setOpen] = useState(false);
  // On the intro the stack opens and closes by itself; pressing a layer takes over
  useEffect(() => { if (at || reduce || !seen) return; const t = setInterval(() => setOpen(o => !o), 3400); return () => clearInterval(t); }, [at, reduce, seen]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rz = useSpring(useTransform(mx, [-0.5, 0.5], [-44, -26]), { stiffness: 60, damping: 16 });
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [58, 46]), { stiffness: 60, damping: 16 });
  const l = at ? layers[at - 1] : null;
  return (
    <section id="top" className="scene" onPointerMove={e => { if (!reduce && e.pointerType === 'mouse') { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); } }}>
      <div className="stick"><Pattern />
        <div className="copy">
          <motion.div key={at} initial={{ y: 26 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 20 }}>
            {l ? <><p className="where">Inside InvoLeaf, my invoicing app</p><h2>{l.name}</h2><ul className="techs">{l.tech.map(t => <Tech key={t} name={t} />)}</ul><p className="lead">{l.text}</p><button type="button" className="btn line back" onClick={() => setAt(0)}>Back to intro</button></> : <Intro />}
          </motion.div>
        </div>
        <div className="space" ref={box} aria-hidden={at === 0}>
          <motion.div className="pile" style={{ rotateX: rx, rotateZ: rz }}>{layers.map((x, i) => <Slab key={x.id} i={i} at={at} open={at > 0 || open} />)}</motion.div>
        </div>
        <div className="jump" role="group" aria-label="Look inside InvoLeaf, layer by layer">{layers.map((x, i) => <button key={x.id} type="button" aria-pressed={at === i + 1} onClick={() => setAt(at === i + 1 ? 0 : i + 1)}>{x.name}{at === i + 1 && <motion.span layoutId="mark" />}</button>)}</div>
      </div>
      <Marquee />
    </section>
  );
}
