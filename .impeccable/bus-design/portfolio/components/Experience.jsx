import { Bus } from 'lucide-react';
import { service } from '../../../data/portfolioData';

const Experience = () => (
  <section className="section amber" id="work" aria-labelledby="work-title">
    <div className="wrap split">
      <h2 id="work-title">Experience and education</h2>
      <ol className="jobs">
        {service.map((job) => (
          <li key={job.position}>
            <p className="dates">{job.dates}</p>
            <div>
              <h3>{job.position}</h3>
              <p className="office">
                {job.url ? <a href={job.url} target="_blank" rel="noopener noreferrer">{job.office}</a> : job.office}
              </p>
              {job.duties.length > 0 && <ul>{job.duties.map((d) => <li key={d}>{d}</li>)}</ul>}
            </div>
          </li>
        ))}
        {/* rides down the line while the section scrolls past */}
        <li className="track" aria-hidden="true"><span><Bus size={24} /></span></li>
      </ol>
    </div>
  </section>
);

export default Experience;
