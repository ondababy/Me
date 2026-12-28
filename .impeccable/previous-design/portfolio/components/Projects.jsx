import { projects } from '../../../data/portfolioData';
import ProjectArt from './ProjectArt';

const Projects = () => (
  <section className="section" id="projects" aria-labelledby="projects-title">
    <div className="wrap">
      <h2 id="projects-title">Projects</h2>
      <ul className="projects">
        {projects.map((p) => (
          <li key={p.name} className={`project project-${p.art}`}>
            <ProjectArt name={p.art} />
            <div>
              <h3>{p.name}</h3>
              <p>{p.about}</p>
              <p className="soft">{p.tools}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
