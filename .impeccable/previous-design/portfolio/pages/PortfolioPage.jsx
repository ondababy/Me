import Header from '../components/Header';
import Cover from '../components/Cover';
import Payslip from '../components/Payslip';
import Projects from '../components/Projects';
import { About, Service, Tools, Contact } from '../components/Sections';
import { person } from '../../../data/portfolioData';

const PortfolioPage = () => (
  <div id="top">
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <Cover />
      <About />
      <Payslip />
      <Projects />
      <Service />
      <Tools />
      <Contact />
    </main>
    <footer>
      <div className="wrap">
        <p>© {new Date().getFullYear()} {person.name}</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  </div>
);

export default PortfolioPage;
