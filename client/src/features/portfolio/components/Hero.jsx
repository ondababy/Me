import { person, signs } from '../../../data/portfolioData';
import DotImage from './DotImage';
import DotSign from './DotSign';

const Hero = () => (
  <section className="hero wrap" aria-labelledby="headline">
    <div>
      <h1 id="headline">I build <span className="sr-only">web systems, booking tools, POS systems, school sites, online stores and AI archives</span></h1>
      <DotSign words={signs} />
      <p>
        I’m {person.name}, an Application Developer at the Asian Institute of Management.
        I’m open for sideline projects.
      </p>
      <div className="actions">
        <a className="btn" href="#contact">Send a request</a>
        <a className="link" href="#projects">See my projects</a>
      </div>
    </div>
    <DotImage src={person.portrait} cols={90} rows={118} photo label={`Portrait of ${person.name} drawn in dots`} />
  </section>
);

export default Hero;
