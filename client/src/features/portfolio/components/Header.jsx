import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { person } from '../../../data/portfolioData';

const items = [
  ['about', 'About'],
  ['services', 'Services'],
  ['projects', 'Projects'],
  ['work', 'Experience'],
  ['tools', 'Skills'],
  ['contact', 'Contact'],
];

const ThemeButton = () => {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  const change = () => {
    const next = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* storage blocked: lasts for this visit */ }
    setLight(!light);
  };
  return (
    <button type="button" className="icon-btn" onClick={change}>
      {light ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
      <span className="sr-only">{light ? 'Switch to dark theme' : 'Switch to light theme'}</span>
    </button>
  );
};

const Header = () => {
  const [current, setCurrent] = useState('');
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const update = () => {
      const passed = items.filter(([id]) => document.getElementById(id).getBoundingClientRect().top < 200);
      setCurrent(passed.at(-1)?.[0] ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="bar wrap">
      <a className="bar-name" href="#top">{person.name}</a>
      <nav id="site-nav" aria-label="Sections" data-open={open}>
        {items.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="bar-end">
        <ThemeButton />
        <button ref={toggle} type="button" className="icon-btn bar-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">Menu</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
