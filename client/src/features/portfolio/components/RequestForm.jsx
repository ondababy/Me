import { useRef, useState } from 'react';
import { person } from '../../../data/portfolioData';

const SUBJECT = 'Project request';
const onPhone = window.matchMedia('(pointer: coarse)').matches;

const gmailLink = (body) => `https://mail.google.com/mail/?${new URLSearchParams({ view: 'cm', fs: '1', to: person.email, su: SUBJECT, body })}`;
/* email apps expect Windows line endings and %20 for spaces */
const appLink = (body) => `mailto:${person.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

/* Fills in an email for the visitor to send. The site itself stores and sends nothing.
   Computers get Gmail first because many have no email app set up, so mailto links do nothing there. */
const RequestForm = ({ need, setNeed }) => {
  const [from, setFrom] = useState('');
  const [error, setError] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState('');
  const field = useRef(null);

  const message = from.trim() ? `${need.trim()}\n\nFrom: ${from.trim()}` : need.trim();

  const write = (withGmail) => {
    if (!need.trim()) {
      setError(true);
      field.current.focus();
      return;
    }
    if (withGmail) window.open(gmailLink(message), '_blank', 'noopener');
    else window.location.href = appLink(message);
    setCopied('');
    setOpened(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(`Message copied. Paste it in an email to ${person.email}.`);
    } catch {
      setCopied(`Copy did not work. Select your message above and send it to ${person.email}.`);
    }
  };

  return (
    <form className="ask" onSubmit={(event) => { event.preventDefault(); write(!onPhone); }} noValidate>
      <div>
        <label htmlFor="from">Your name or office</label>
        <input id="from" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="organization" maxLength={120} />
      </div>
      <div>
        <label htmlFor="need">What do you need built?</label>
        <textarea
          id="need"
          ref={field}
          rows={3}
          maxLength={1500}
          value={need}
          placeholder="A school website, an online store, a records system…"
          aria-invalid={error}
          aria-describedby={error ? 'need-error' : undefined}
          onChange={(e) => { setNeed(e.target.value); setError(false); }}
        />
        {error && <p className="error" id="need-error">Write a line about what you need first.</p>}
      </div>
      <div className="actions">
        <button className="btn" type="submit">{onPhone ? 'Write the email' : 'Write in Gmail'}</button>
        {!onPhone && <button className="link" type="button" onClick={() => write(false)}>Use my email app</button>}
      </div>
      <div className="note soft">
        <p role="status">
          {copied || (opened
            ? 'Press Send in the email to finish. If nothing opened, copy your message instead.'
            : `${onPhone ? 'Your email app' : 'Gmail'} will open with your message already filled in. Just press Send.`)}
        </p>
        {opened && <button className="link" type="button" onClick={copy}>Copy my message</button>}
      </div>
    </form>
  );
};

export default RequestForm;
