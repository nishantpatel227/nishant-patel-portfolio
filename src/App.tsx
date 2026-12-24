import { useEffect, useState } from 'react';
import { motion, MotionConfig, useScroll } from 'motion/react';
import Stack from './Stack';
import Projects from './Projects';
import About from './About';
import Automation from './Automation';
import CaseStudy from './CaseStudy';
import Contact from './Contact';
import Search from './Search';
import { Logo } from './Tech';


function Mark() {
  return <svg viewBox="6 6 91 88" aria-hidden="true">
    <motion.path d="M8 8H22L46 58V8H60V92H46L22 42V92H8Z" fill="#fff" initial={{ y: 60 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }} />
    <motion.path d="M66 8H70A25 25 0 0 1 70 58H66V44H70A11 11 0 0 0 70 22H66Z" fill="#f0a80f" initial={{ x: 40, rotate: 120 }} animate={{ x: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 110, damping: 12, delay: .15 }} /></svg>;
}

const links = [['ai', 'AI'], ['projects', 'Projects'], ['about', 'About'], ['contact', 'Contact']];

export default function App() {
  const { scrollYProgress: page } = useScroll(), [here, setHere] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setHere(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section[id]').forEach(e => io.observe(e)); return () => io.disconnect();
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <nav aria-label="Main"><a href="#top" aria-label="Nishant Patel, back to top"><Mark /></a><div>{links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={here === id ? 'location' : undefined}>{name}</a>)}<Search /></div><motion.i className="far" style={{ scaleX: page }} /></nav>
      <main>
        <Stack /><Automation /><Projects /><About /><Contact />
      </main>
      <CaseStudy />
      <footer><div className="wrap"><span>Nishant Patel, Edmonton, Alberta</span><a href="https://github.com/nishantpatel227/nishant-patel-portfolio" target="_blank" rel="noopener"><Logo name="GitHub" />This site’s code on GitHub</a></div></footer>
    </MotionConfig>);
}
