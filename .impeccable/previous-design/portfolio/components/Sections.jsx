import { useState } from 'react';
import { Copy, FileText, Mail, Phone } from 'lucide-react';
import { about, certificates, facts, links, person, service, tools } from '../../../data/portfolioData';
import RequestForm from './RequestForm';

export const About = () => (
  <section className="section" id="about" aria-labelledby="about-title">
    <div className="wrap about">
      <div>
        <h2 id="about-title">About me</h2>
        {about.map((text) => <p key={text}>{text}</p>)}
      </div>
      <dl className="facts">
        {facts.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </div>
  </section>
);

export const Service = () => (
  <section className="section tint" id="work" aria-labelledby="work-title">
    <div className="wrap split">
      <h2 id="work-title">Experience and education</h2>
      <ol className="jobs">
        {service.map((job) => (
          <li key={job.position}>
            <p className="dates">{job.dates}</p>
            <div>
              <h3>{job.position}</h3>
              <p className="soft">
                {job.url ? <a href={job.url} target="_blank" rel="noopener noreferrer">{job.office}</a> : job.office}
              </p>
              {job.duties.length > 0 && <ul>{job.duties.map((d) => <li key={d}>{d}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const Tools = () => (
  <section className="section" id="tools" aria-labelledby="tools-title">
    <div className="wrap">
      <h2 id="tools-title">Skills and tools</h2>
      <dl className="tools">
        {tools.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            {items.map((item) => <dd key={item}>{item}</dd>)}
          </div>
        ))}
      </dl>
      <div className="certs">
        <h3>Certificates</h3>
        <ul>
          {certificates.map((c) => (
            <li key={c.name}>
              <a href={c.file} target="_blank" rel="noopener noreferrer">
                <FileText size={24} strokeWidth={1.75} aria-hidden="true" />
                <span><strong>{c.name}</strong>{c.issuer}</span>
                <span className="view">View PDF</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export const Contact = () => {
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
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-in">
        <div className="reach">
          <h2 id="contact-title">Tell me what your office needs</h2>
          <p>Send a short description and I’ll reply by email.</p>
          <ul className="reach-list">
            <li><Mail size={20} aria-hidden="true" /><a href={`mailto:${person.email}`}>{person.email}</a></li>
            <li><Phone size={20} aria-hidden="true" /><a href={`tel:${person.phone}`}>{person.phone}</a></li>
          </ul>
          <button type="button" className="btn btn-ghost" onClick={copy}><Copy size={18} aria-hidden="true" />Copy email address</button>
          <p className="note" role="status">{copied}</p>
          <ul className="social">
            {links.map((l) => (
              <li key={l.label}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <RequestForm />
      </div>
    </section>
  );
};
