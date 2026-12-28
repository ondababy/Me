import { useState } from 'react';
import { person, services } from '../../../data/portfolioData';
import About from '../components/About';
import Contact from '../components/Contact';
import DotSign from '../components/DotSign';
import Experience from '../components/Experience';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import { Certificates, Skills } from '../components/Skills';
import Services from '../components/Services';

const closing = [person.name.toUpperCase()];
const starters = services.map((s) => s.ask);

const PortfolioPage = () => {
  const [need, setNeed] = useState('');

  /* Puts the chosen service in the request form without losing anything already typed. */
  const startRequest = (ask) => {
    const typed = need.split('\n').filter((line) => !starters.includes(line.trim())).join('\n').trim();
    setNeed(typed ? `${ask}\n${typed}` : `${ask}\n`);
    document.getElementById('contact').scrollIntoView();
    document.getElementById('need').focus({ preventScroll: true });
  };

  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services onStart={startRequest} />
        <Projects />
        <Experience />
        <Skills />
        <Certificates />
        <Contact need={need} setNeed={setNeed} />
      </main>
      <footer>
        <DotSign words={closing} />
        <div className="wrap">
          <p>© {new Date().getFullYear()} {person.name}</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioPage;
