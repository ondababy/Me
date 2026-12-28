import { person } from '../../../data/portfolioData';

const Cover = () => (
  <section className="hero" aria-labelledby="headline">
    <div className="wrap hero-in">
      <div className="hero-text">
        <h1 id="headline">I build web systems for offices and schools</h1>
        <p>
          I’m {person.name}, an Application Developer at the Asian Institute of Management.
          I’m open for sideline projects.
        </p>
        <div className="actions">
          <a className="btn" href="#contact">Send a request</a>
          <a className="btn btn-line" href="#projects">See my projects</a>
        </div>
      </div>
      <div className="hero-photo">
        <img src={person.portrait} alt={`Portrait of ${person.name}`} width="710" height="929" />
      </div>
    </div>
  </section>
);

export default Cover;
