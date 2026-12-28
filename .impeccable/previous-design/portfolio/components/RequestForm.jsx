import { useRef, useState } from 'react';
import { person } from '../../../data/portfolioData';

/* Builds an email from what the visitor typed. Nothing is stored or sent by the site. */
const RequestForm = () => {
  const [need, setNeed] = useState('');
  const [from, setFrom] = useState('');
  const [error, setError] = useState(false);
  const [note, setNote] = useState('');
  const field = useRef(null);

  const submit = (event) => {
    event.preventDefault();
    if (!need.trim()) {
      setError(true);
      field.current.focus();
      return;
    }
    const body = from.trim() ? `${need.trim()}\n\nFrom: ${from.trim()}` : need.trim();
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent('Project request')}&body=${encodeURIComponent(body)}`;
    setNote(`Your email app should open. If it does not, write to ${person.email}.`);
  };

  return (
    <form className="ask" onSubmit={submit} noValidate>
      <div>
        <label htmlFor="from">Your name or office</label>
        <input id="from" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="organization" />
      </div>
      <div>
        <label htmlFor="need">What do you need built?</label>
        <textarea
          id="need"
          ref={field}
          rows={5}
          value={need}
          placeholder="A school website, an online store, a records system…"
          aria-invalid={error}
          aria-describedby={error ? 'need-error' : undefined}
          onChange={(e) => { setNeed(e.target.value); setError(false); }}
        />
        {error && <p className="error" id="need-error">Write a line about what you need, then send.</p>}
      </div>
      <button className="btn" type="submit">Write the email</button>
      <p className="note" role="status">{note || 'This opens your email app with the message filled in.'}</p>
    </form>
  );
};

export default RequestForm;
