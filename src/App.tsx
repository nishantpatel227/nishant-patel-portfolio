import { useEffect, useState } from 'react';
import { motion, MotionConfig, useReducedMotion, useScroll } from 'motion/react';
import Stack from './Stack';
import Projects from './Projects';
import About from './About';
import Automation from './Automation';
import CaseStudy from './CaseStudy';
import Contact from './Contact';
import Search from './Search';
import { logoBox, logoN, logoP } from './logo';
import { Logo } from './Tech';


function Mark() {
  const from = useReducedMotion() ? false : { pathLength: 0 };
  return <svg viewBox={logoBox} aria-hidden="true" fill="none" strokeWidth="15">
    <motion.path d={logoN} stroke="#fff" initial={from} animate={{ pathLength: 1 }} transition={{ duration: .6, ease: 'easeOut' }} />
    <motion.path d={logoP} stroke="var(--accent)" initial={from} animate={{ pathLength: 1 }} transition={{ duration: .7, ease: 'easeOut', delay: .35 }} /></svg>;
}

const links = [['projects', 'Projects'], ['about', 'About'], ['ai', 'AI'], ['contact', 'Contact']];

export default function App() {
  const { scrollYProgress: page } = useScroll(), [here, setHere] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setHere(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section[id]').forEach(e => io.observe(e)); return () => io.disconnect();
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <nav aria-label="Main"><a href="#top" className="brand" aria-label="Nishant Patel, back to top"><Mark /><b>Nishant<br />Patel</b></a><div>{links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={here === id ? 'location' : undefined}>{name}</a>)}<Search /></div><motion.i className="far" style={{ scaleX: page }} /></nav>
      <main>
        <Stack /><Projects /><About /><Automation /><Contact />
      </main>
      <CaseStudy />
      <footer><div className="wrap"><span>Nishant Patel, Edmonton, Alberta</span><a href="https://github.com/nishantpatel227/nishant-patel-portfolio" target="_blank" rel="noopener"><Logo name="GitHub" />This site’s code on GitHub</a></div></footer>
    </MotionConfig>);
}
