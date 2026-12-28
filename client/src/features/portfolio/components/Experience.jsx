import { service } from '../../../data/portfolioData';

const Experience = () => (
  <section className="section wrap split" id="work" aria-labelledby="work-title">
    <h2 id="work-title">Experience and education</h2>
    <ol className="rows">
      {service.map((job) => (
        <li key={job.position}>
          <p className="soft">{job.dates}</p>
          <div>
            <h3>{job.position}</h3>
            <p>{job.url ? <a href={job.url} target="_blank" rel="noopener noreferrer">{job.office}</a> : job.office}</p>
            {job.duties.length > 0 && <ul className="soft">{job.duties.map((d) => <li key={d}>{d}</li>)}</ul>}
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
