import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { person } from '../../../data/portfolioData';

const stops = [
  ['about', 'About'],
  ['services', 'Services'],
  ['projects', 'Projects'],
  ['work', 'Experience'],
  ['tools', 'Skills'],
];

const taguigTime = () => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Manila' }).format(new Date());

const Clock = () => {
  const [time, setTime] = useState(taguigTime);
  useEffect(() => {
    const timer = setInterval(() => setTime(taguigTime()), 5000);
    return () => clearInterval(timer);
  }, []);
  return <p className="clock">Taguig <time>{time}</time></p>;
};

const ThemeButton = () => {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  const change = () => {
    const next = !light;
    document.documentElement.dataset.theme = next ? 'light' : 'dark';
    try { localStorage.setItem('theme', next ? 'light' : 'dark'); } catch { /* storage blocked: lasts for this visit */ }
    setLight(next);
  };
  return (
    <button type="button" className="icon-btn" onClick={change}>
      {light ? <Moon size={20} aria-hidden="true" /> : <Sun size={20} aria-hidden="true" />}
      <span className="sr-only">{light ? 'Switch to dark theme' : 'Switch to light theme'}</span>
    </button>
  );
};

const Header = () => {
  const [current, setCurrent] = useState('');
  const [open, setOpen] = useState(false);
  const bar = useRef(null);
  const fill = useRef(null);
  const toggle = useRef(null);

  /* The bottom edge of the header is the route: it fills from stop to stop as the page scrolls. */
  useEffect(() => {
    const update = () => {
      const width = bar.current.offsetWidth;
      const scrolled = window.scrollY;
      const end = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const points = [[0, 0]];
      let found = '';
      [...stops, ['contact']].forEach(([id]) => {
        const at = document.getElementById(id).getBoundingClientRect().top + scrolled - 160;
        if (at < scrolled) found = id;
        const dot = bar.current.querySelector(`[data-stop='${id}']`);
        if (dot?.offsetParent) {
          const box = dot.getBoundingClientRect();
          points.push([Math.min(at, end), box.left + box.width / 2]);
        }
      });
      points.push([end, width]);
      const next = points.findIndex(([at]) => at > scrolled);
      let x = width;
      if (next > 0) {
        const [fromAt, fromX] = points[next - 1];
        const [toAt, toX] = points[next];
        x = fromX + ((scrolled - fromAt) / (toAt - fromAt)) * (toX - fromX);
      }
      fill.current.style.transform = `scaleX(${x / width})`;
      setCurrent(found);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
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
    <header className="bar" ref={bar}>
      <a className="bar-name" href="#top">Adrian Onda<span className="sr-only">, {person.title}, back to top</span></a>
      <nav id="site-nav" aria-label="Sections" data-open={open}>
        {stops.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>
            {label}
            <span className="stop-dot" data-stop={id} aria-hidden="true" />
          </a>
        ))}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Contact me</a>
      </nav>
      <div className="bar-end">
        <Clock />
        <ThemeButton />
        <a className="btn btn-small" href="#contact">Contact me</a>
        <button ref={toggle} type="button" className="icon-btn bar-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">Menu</span>
        </button>
      </div>
      <span className="route" aria-hidden="true"><span ref={fill} /></span>
    </header>
  );
};

export default Header;
