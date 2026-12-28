import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { links, person } from '../../../data/portfolioData';
import RequestForm from './RequestForm';

const Contact = ({ need, setNeed }) => {
  const [copied, setCopied] = useState(''); // '', 'yes' or 'failed'
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied('yes');
    } catch {
      setCopied('failed');
    }
  };

  useEffect(() => {
    if (copied !== 'yes') return undefined;
    const timer = setTimeout(() => setCopied(''), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <section className="section wrap" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="big">Tell me what your office needs</h2>
      <div className="contact">
        <RequestForm need={need} setNeed={setNeed} />
        <div className="reach">
          <p className="soft">Or write to me directly. I’ll reply by email.</p>
          <div className="reach-email">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <button type="button" className="icon-btn" title="Copy email address" onClick={copy}>
              {copied === 'yes' ? <Check size={19} aria-hidden="true" /> : <Copy size={19} aria-hidden="true" />}
              <span className="sr-only">Copy email address</span>
            </button>
          </div>
          <p className={copied === 'failed' ? 'soft' : 'sr-only'} role="status">
            {copied === 'yes' && 'Email address copied.'}
            {copied === 'failed' && 'Copy did not work. Select the address instead.'}
          </p>
          <a href={`tel:${person.phone}`}>{person.phone}</a>
          <ul>
            {links.map((l) => (
              <li key={l.label}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
