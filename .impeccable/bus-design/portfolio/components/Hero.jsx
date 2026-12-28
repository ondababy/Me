import { person, signs } from '../../../data/portfolioData';
import DotSign from './DotSign';

const Hero = () => (
  <section className="hero" aria-labelledby="headline">
    <div className="hero-main">
      <DotSign words={signs} alignTo="headline" label="Lit sign showing what I build: web systems, booking, point of sale, school sites, online stores and AI archives" />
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
    </div>
    <div className="hero-photo">
      <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path pathLength="1" className="r-white" d="M-20 520H60A60 60 0 0 0 120 460V210A90 90 0 0 1 210 120H620" />
        <path pathLength="1" className="r-coral" d="M-20 562H60A102 102 0 0 0 162 460V210A48 48 0 0 1 210 162H620" />
        <path pathLength="1" className="r-blue" d="M-20 604H60A144 144 0 0 0 204 460V210A6 6 0 0 1 210 204H620" />
      </svg>
      <img src={person.portrait} alt={`Portrait of ${person.name}`} width="710" height="929" fetchPriority="high" />
    </div>
  </section>
);

export default Hero;
