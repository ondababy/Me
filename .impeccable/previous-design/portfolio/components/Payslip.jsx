import { person, services } from '../../../data/portfolioData';

/* The one payslip on the page: what a client gets, laid out as earnings. */
const Payslip = () => (
  <section className="services" id="services" aria-labelledby="services-title">
    <div className="wrap services-in">
      <div className="services-text">
        <h2 id="services-title">What you get when you hire me</h2>
        <p>
          Tell me how your office handles the work today. I build the screens your staff use,
          the database behind them and the reports that come out.
        </p>
        <a className="btn btn-light" href="#contact">Send a request</a>
      </div>
      <div className="slip">
        <div className="slip-head">
          <p><strong>{person.name}</strong>{person.title}</p>
          <p><strong>Payslip</strong>2022 to present</p>
        </div>
        <table>
          <caption className="sr-only">Services and the tools used for each</caption>
          <thead>
            <tr><th scope="col">Earnings</th><th scope="col">Details</th></tr>
          </thead>
          <tbody>
            {services.map(([item, detail]) => (
              <tr key={item}><th scope="row">{item}</th><td>{detail}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="slip-net">
          <p><span>Net pay</span><strong>A system built for your office</strong></p>
          <p className="stamp">Open for sidelines</p>
        </div>
      </div>
    </div>
  </section>
);

export default Payslip;
