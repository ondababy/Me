import { about, facts } from '../../../data/portfolioData';

const About = () => (
  <section className="section wrap about" id="about" aria-labelledby="about-title">
    <div>
      <h2 id="about-title">About me</h2>
      {about.map((text) => <p key={text}>{text}</p>)}
    </div>
    <dl className="facts">
      {facts.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  </section>
);

export default About;
