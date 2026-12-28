import { useState } from 'react';
import { projects } from '../../../data/portfolioData';
import ProjectArt from './ProjectArt';

const Projects = () => {
  const [{ active, last }, setShown] = useState({ active: projects[0].art, last: null });
  const show = (art) => setShown((shown) => (shown.active === art ? shown : { active: art, last: shown.active }));

  return (
    <section className="section wrap" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="board">
        <ul>
          {projects.map((p) => (
            <li key={p.name} data-active={p.art === active} onMouseEnter={() => show(p.art)}>
              <ProjectArt name={p.art} />
              <h3>
                <button type="button" aria-pressed={p.art === active} onClick={() => show(p.art)} onFocus={() => show(p.art)}>{p.name}</button>
              </h3>
              <p>{p.about}</p>
              <p className="soft">{p.tools}</p>
            </li>
          ))}
        </ul>
        <div className="stage">
          {/* the last picture stays underneath so the frame is never empty during the wipe */}
          {last && <div className="under" aria-hidden="true"><ProjectArt name={last} /></div>}
          <ProjectArt key={active} name={active} />
        </div>
      </div>
    </section>
  );
};

export default Projects;
