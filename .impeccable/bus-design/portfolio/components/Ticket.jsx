import { useState } from 'react';
import { person, services } from '../../../data/portfolioData';

/* A conductor's ticket: picking a service punches it, and the stub starts the request. */
const Ticket = ({ onStart }) => {
  const [id, setId] = useState(services[0].id);
  const chosen = services.find((s) => s.id === id);

  return (
    <section className="section field" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="heading">
          <h2 id="services-title">Pick what you need</h2>
          <p>I’ll punch your ticket. It shows what the work covers and where I’ve done it before.</p>
        </div>
        <div className="ticket">
          <fieldset>
            <legend>I need a…</legend>
            {services.map((s) => (
              <label key={s.id}>
                <input type="radio" name="service" value={s.id} checked={s.id === id} onChange={() => setId(s.id)} />
                <span className="hole" aria-hidden="true" />
                {s.name}
              </label>
            ))}
          </fieldset>
          <div className="stub">
            <div className="stub-top">
              <p>{person.name}<br />{person.title}</p>
              <p className="stamp">Open for sidelines</p>
            </div>
            <div aria-live="polite">
              <h3>{chosen.name}</h3>
              <dl>
                <div><dt>What it covers</dt><dd>{chosen.covers}</dd></div>
                {chosen.tools && <div><dt>Built with</dt><dd>{chosen.tools}</dd></div>}
                <div><dt>Where I’ve done this</dt><dd>{chosen.before}</dd></div>
              </dl>
            </div>
            <button type="button" className="btn btn-ink" onClick={() => onStart(chosen.ask)}>Start this request</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ticket;
