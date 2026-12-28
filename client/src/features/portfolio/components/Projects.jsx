import { useEffect, useState } from 'react';
import { projects } from '../../../data/portfolioData';
import DotImage from './DotImage';
import { projectArt } from './projectArt';

const wide = window.matchMedia('(min-width: 1001px)');

const Projects = () => {
  const [active, setActive] = useState(projects[0].art);
  const [sideBySide, setSideBySide] = useState(wide.matches);

  useEffect(() => {
    const update = () => setSideBySide(wide.matches);
    wide.addEventListener('change', update);
    return () => wide.removeEventListener('change', update);
  }, []);

  const art = (name) => <DotImage {...projectArt[name]} cols={60} rows={48} />;

  return (
    <section className="section wrap" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="board">
        <ul>
          {projects.map((p) => (
            <li key={p.name} data-active={sideBySide ? p.art === active : undefined} onMouseEnter={() => setActive(p.art)} onFocus={() => setActive(p.art)}>
              {!sideBySide && art(p.art)}
              <h3>
                {sideBySide
                  ? <button type="button" aria-pressed={p.art === active} onClick={() => setActive(p.art)}>{p.name}</button>
                  : p.name}
              </h3>
              <p>{p.about} <span className="soft">{p.tools}</span></p>
              {p.url && (
                <a className="link" href={p.url} target="_blank" rel="noopener noreferrer">View live site<span className="sr-only">: {p.name}</span></a>
              )}
            </li>
          ))}
        </ul>
        {sideBySide && <div className="stage">{art(active)}</div>}
      </div>
    </section>
  );
};

export default Projects;
