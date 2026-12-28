import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { person } from '../../../data/portfolioData';

const items = [
  ['about', 'About'],
  ['services', 'Services'],
  ['projects', 'Projects'],
  ['work', 'Experience'],
  ['tools', 'Skills'],
];

const Header = () => {
  const [current, setCurrent] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      let found = '';
      [...items, ['contact']].forEach(([id]) => {
        if (document.getElementById(id)?.getBoundingClientRect().top < 160) found = id;
      });
      setCurrent(found);
    };
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className="bar">
      <div className="wrap bar-in">
        <a className="bar-name" href="#top">{person.name}</a>
        <button
          type="button"
          className="bar-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">Menu</span>
        </button>
        <nav id="site-nav" aria-label="Sections" data-open={open}>
          {items.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn-small" href="#contact" onClick={() => setOpen(false)}>Contact me</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
