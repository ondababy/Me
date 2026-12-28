import { useState } from 'react';
import { Copy, Mail, Phone } from 'lucide-react';
import { links, person } from '../../../data/portfolioData';
import RequestForm from './RequestForm';

const Contact = ({ need, setNeed }) => {
  const [copied, setCopied] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied('Email address copied.');
    } catch {
      setCopied('Copy did not work. Select the address above instead.');
    }
  };

  return (
    <section className="section field" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact">
        <div className="reach">
          <h2 id="contact-title">Tell me what your office needs</h2>
          <p>Send a short description and I’ll reply by email.</p>
          <ul className="reach-list">
            <li><Mail size={22} aria-hidden="true" /><a href={`mailto:${person.email}`}>{person.email}</a></li>
            <li><Phone size={22} aria-hidden="true" /><a href={`tel:${person.phone}`}>{person.phone}</a></li>
          </ul>
          <button type="button" className="btn btn-line" onClick={copy}><Copy size={18} aria-hidden="true" />Copy email address</button>
          <p className="note" role="status">{copied}</p>
          <ul className="social">
            {links.map((l) => (
              <li key={l.label}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <RequestForm need={need} setNeed={setNeed} />
      </div>
    </section>
  );
};

export default Contact;
