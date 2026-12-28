import { useState } from 'react';
import { Plus } from 'lucide-react';
import { services } from '../../../data/portfolioData';

const Services = ({ onStart }) => {
  const [open, setOpen] = useState(services[0].id);

  return (
    <section className="section wrap split" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Services</h2>
      <ul className="services">
        {services.map((s) => (
          <li key={s.id} data-open={open === s.id}>
            <h3>
              <button type="button" aria-expanded={open === s.id} aria-controls={`service-${s.id}`} onClick={() => setOpen(open === s.id ? '' : s.id)}>
                {s.name}
                <Plus size={24} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </h3>
            <div className="fold" id={`service-${s.id}`}>
              <div>
                <p>{s.covers}.</p>
                <p className="soft">Done before: {s.before}.{s.tools && ` Built with ${s.tools}.`}</p>
                <button type="button" className="link" onClick={() => onStart(s.ask)}>Start this request</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Services;
