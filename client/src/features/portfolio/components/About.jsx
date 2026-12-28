import { about, facts, person } from '../../../data/portfolioData';

const About = () => (
  <section className="section wrap split" id="about" aria-labelledby="about-title">
    <div>
      <h2 id="about-title">About</h2>
      <img className="photo" src={person.portrait} alt={`Portrait of ${person.name}`} width="710" height="929" loading="lazy" />
    </div>
    <div>
      {about.map((text, i) => <p key={text} className={i ? 'soft' : 'lead'}>{text}</p>)}
      <dl className="facts">
        {facts.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
