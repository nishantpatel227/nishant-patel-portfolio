import { useEffect, useRef, useState } from 'react';
import { projects, techOf } from './data';
import { studies } from './studies';
import Demo from './Demo';
import Shot from './Shot';
import { Logo, Tech } from './Tech';
import { Visual } from './Projects';
const order = projects.filter(p => studies[p.id]);
export const openStudy = (id: string) => dispatchEvent(new CustomEvent('study', { detail: id }));

export default function CaseStudy() {
  const ref = useRef<HTMLDialogElement>(null), [id, setId] = useState<string | null>(null);
  useEffect(() => { const f = (e: Event) => setId((e as CustomEvent<string>).detail); addEventListener('study', f); return () => removeEventListener('study', f); }, []);
  useEffect(() => { const d = ref.current!; if (id && !d.open) d.showModal(); document.documentElement.classList.toggle('locked', !!id); d.scrollTop = 0; }, [id]);
  const p = projects.find(x => x.id === id), s = id ? studies[id] : null;
  const next = p && order[(order.indexOf(p) + 1) % order.length];
  return (
    <dialog ref={ref} className="study" aria-labelledby="study-title" onClose={() => setId(null)} onClick={e => { if (e.target === ref.current) ref.current!.close(); }}>
      {p && s && next && <div className="sheet" key={p.id}>
        <header><h2 id="study-title">{p.name}</h2><button type="button" className="btn dark" onClick={() => ref.current!.close()}>Close</button></header>
        <div className="shot">{p.image ? <Shot file={p.image} sizes="(max-width:480px) 300px, (max-width:860px) 92vw, 980px" alt={`${p.name} screen with demo data`} /> : <Visual kind={p.visual!} />}</div>
        <div className="facts">{s.facts.map(([a, b]) => <p key={b}><b>{a}</b>{b}</p>)}</div>
        <dl className="why"><div><dt>The need</dt><dd>{s.need}</dd></div><div className="hard"><dt>The hard part</dt><dd>{s.hard}</dd></div><div><dt>How I solved it</dt><dd>{s.how}</dd></div><div><dt>Where it stands</dt><dd>{s.result}</dd></div></dl>
        {p.id === 'involeaf' && <Demo />}
        <ul className="techs">{techOf(p).map(t => <Tech key={t} name={t} />)}</ul>
        <footer>{p.repo && <a className="btn dark" href={`https://github.com/${p.repo}`} target="_blank" rel="noopener"><Logo name="GitHub" />See the code on GitHub</a>}<button type="button" className="btn" onClick={() => setId(next.id)}>Next: {next.name}</button></footer>
      </div>}
    </dialog>);
}
