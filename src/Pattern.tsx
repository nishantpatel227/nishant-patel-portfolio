import { useEffect, useRef } from 'react';
// Moving background: an isometric grid (same angle as the 3D stack) or arcs like the bowl of the p in the logo.
// A brighter copy of the grid follows the mouse.
export default function Pattern({ kind = 'iso' }: { kind?: 'iso' | 'arc' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!, host = el.parentElement!;
    const io = new IntersectionObserver(([e]) => host.classList.toggle('away', !e.isIntersecting)); io.observe(host);
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const r = host.getBoundingClientRect(); el.style.setProperty('--x', `${e.clientX - r.left}px`); el.style.setProperty('--y', `${e.clientY - r.top}px`); };
    host.addEventListener('pointermove', move); return () => { io.disconnect(); host.removeEventListener('pointermove', move); };
  }, []);
  return <div ref={ref} className={`pattern ${kind}`} aria-hidden="true"><i /><div className="glow"><i /></div></div>;
}
