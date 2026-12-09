'use client';

import { useEffect, useRef, useState } from 'react';
import AcIcon from '../Icon.jsx';

/* Shared bits for the account tabs: labelled field, a card wrapper, a toggle and a short-lived status note. */
export function Field({ label, id, hint, error, children }) {
  return (
    <div className={`ac-f${error ? ' err' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? <small className="ac-f-err" role="alert">{error}</small> : hint ? <small>{hint}</small> : null}
    </div>
  );
}

export function Card({ title, sub, children, className = '' }) {
  return (
    <div className={`ac-card ${className}`.trim()}>
      {title ? <h3 className="ac-ct">{title}</h3> : null}
      {sub ? <p className="ac-cs">{sub}</p> : null}
      {children}
    </div>
  );
}

export function Toggle({ on, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={`ac-sw${on ? ' on' : ''}`} onClick={() => onChange(!on)}>
      <i />
    </button>
  );
}

/* Returns [node, show(text)]: an inline success note that hides itself after a few seconds. */
export function useNote() {
  const [msg, setMsg] = useState('');
  const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const show = (text) => {
    setMsg(text);
    clearTimeout(t.current);
    t.current = setTimeout(() => setMsg(''), 3000);
  };
  const node = msg ? <p className="ac-note" role="status"><AcIcon name="check" />{msg}</p> : null;
  return [node, show];
}
