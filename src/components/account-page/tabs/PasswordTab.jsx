'use client';

import { useState } from 'react';
import AcIcon from '../Icon.jsx';
import { Card, Field, useNote } from './ui.jsx';

const RULES = [
  ['At least 8 characters', (p) => p.length >= 8],
  ['One uppercase letter', (p) => /[A-Z]/.test(p)],
  ['One number', (p) => /\d/.test(p)],
  ['One special character', (p) => /[^A-Za-z0-9]/.test(p)],
];
const LEVELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];

function Pw({ id, value, onChange, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className="ac-pw">
      <input id={id} className="ac-in" type={show ? 'text' : 'password'} value={value} onChange={onChange} autoComplete={autoComplete} />
      <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((s) => !s)}><AcIcon name={show ? 'eyeOff' : 'eye'} /></button>
    </div>
  );
}

export default function PasswordTab() {
  const [v, setV] = useState({ cur: '', next: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [note, showNote] = useNote();

  const set = (k) => (e) => { setV((p) => ({ ...p, [k]: e.target.value })); setErrors((p) => ({ ...p, [k]: '' })); };
  const score = RULES.filter(([, t]) => t(v.next)).length;

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!v.cur) err.cur = 'Enter your current password';
    if (score < RULES.length) err.next = 'Password doesn’t meet all requirements';
    else if (v.next === v.cur) err.next = 'New password must be different';
    if (v.confirm !== v.next) err.confirm = 'Passwords don’t match';
    setErrors(err);
    if (!Object.keys(err).length) { setV({ cur: '', next: '', confirm: '' }); showNote('Password updated'); }
  };

  return (
    <form className="ac-stack" onSubmit={submit} noValidate>
      <Card title="Update your password" sub="Use a strong password you don’t use anywhere else.">
        <div className="ac-narrow">
          <Field label="Current password" id="pw-cur" error={errors.cur}><Pw id="pw-cur" value={v.cur} onChange={set('cur')} autoComplete="current-password" /></Field>
          <Field label="New password" id="pw-new" error={errors.next}><Pw id="pw-new" value={v.next} onChange={set('next')} autoComplete="new-password" /></Field>
          {v.next ? (
            <div className="ac-str" data-s={score}>
              <div className="ac-str-bars">{RULES.map((_, i) => <i key={i} className={i < score ? 'on' : ''} />)}</div>
              <span>{LEVELS[score]}</span>
            </div>
          ) : null}
          <ul className="ac-rules">
            {RULES.map(([l, t]) => <li key={l} className={t(v.next) ? 'ok' : ''}><AcIcon name="check" />{l}</li>)}
          </ul>
          <Field label="Confirm new password" id="pw-cf" error={errors.confirm}><Pw id="pw-cf" value={v.confirm} onChange={set('confirm')} autoComplete="new-password" /></Field>
        </div>
      </Card>
      <div className="ac-actions">
        {note}
        <button type="submit" className="ac-btn gold">Update password</button>
      </div>
    </form>
  );
}
