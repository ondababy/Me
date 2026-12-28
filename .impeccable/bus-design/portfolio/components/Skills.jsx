import { useState } from 'react';
import { FileText } from 'lucide-react';
import { certificates, projects, tools } from '../../../data/portfolioData';

const list = new Intl.ListFormat('en', { type: 'conjunction' });
const mapped = projects.filter((p) => p.uses);

export const Skills = () => {
  const [picked, setPicked] = useState('');
  const project = mapped.find((p) => p.short === picked);

  return (
    <section className="section wrap" id="tools" aria-labelledby="tools-title">
      <h2 id="tools-title">Skills and tools</h2>
      <div className="pick" role="group" aria-label="Show the tools used in one project">
        {['', ...mapped.map((p) => p.short)].map((name) => (
          <button key={name} type="button" aria-pressed={picked === name} onClick={() => setPicked(name)}>
            {name || 'All tools'}
          </button>
        ))}
      </div>
      <p className="pick-note" role="status">
        {project ? `${project.short} uses ${list.format(project.uses)}.` : 'Choose a project to see which tools it uses.'}
      </p>
      <div className="lines">
        {tools.map(({ group, items }) => (
          <div className="line" key={group}>
            <h3>{group}</h3>
            <ul>
              {items.map((item) => (
                <li key={item} data-on={project ? project.uses.includes(item) : undefined}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export const Certificates = () => (
  <section className="wrap certs" aria-labelledby="certs-title">
    <h2 id="certs-title">Certificates</h2>
    <ul>
      {certificates.map((c) => (
        <li key={c.name}>
          <a href={c.file} target="_blank" rel="noopener noreferrer">
            <FileText size={26} strokeWidth={1.75} aria-hidden="true" />
            <span><strong>{c.name}</strong>{c.issuer}</span>
            <span className="view">View PDF</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);
