import { certificates, tools } from '../../../data/portfolioData';

export const Skills = () => (
  <section className="section wrap split" id="tools" aria-labelledby="tools-title">
    <h2 id="tools-title">Skills and tools</h2>
    <dl className="rows">
      {tools.map(({ group, items }) => (
        <div key={group}>
          <dt className="soft">{group}</dt>
          <dd>{items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export const Certificates = () => (
  <section className="section wrap split" aria-labelledby="certs-title">
    <h2 id="certs-title">Certificates</h2>
    <ul className="certs">
      {certificates.map((c) => (
        <li key={c.name}>
          <a href={c.file} target="_blank" rel="noopener noreferrer">{c.name}<span className="sr-only"> (PDF)</span></a>
          <p className="soft">{c.issuer}</p>
        </li>
      ))}
    </ul>
  </section>
);
