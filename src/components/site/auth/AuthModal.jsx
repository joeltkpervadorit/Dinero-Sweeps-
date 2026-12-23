'use client';

import './auth-modal.css';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { signIn } from '@/components/site/auth/session.js';
import CoinRain from '@/components/site/auth/CoinRain.jsx';
import GenieCoins from '@/components/site/auth/GenieCoins.jsx';
import { AFTER_AUTH_HREF, AUTH_ART, AUTH_COPY, AUTH_HASH, LEGAL_LINKS } from '@/components/site/auth/authContent.js';

/* Log in / Register modal, mounted once in the root layout. Any link to `#login` or `#signup` opens it on the
   matching tab (so the existing <a href> CTAs work without extra wiring), and visiting /any-page#signup opens it
   on load. There is no auth backend yet: a valid submit just continues to the lobby. */

const HASH_VIEW = { [AUTH_HASH.login]: 'login', [AUTH_HASH.signup]: 'signup' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[A-Za-z0-9_.]{3,20}$/;

const I = {
  close: 'M6 6l12 12M18 6L6 18',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  eyeOff: 'M3 3l18 18M10.6 5.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7c1.8 0 3.4-.5 4.8-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2',
  gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.5-3-5.5-3.5-5.5-1S10 7 12 7zm0 0c1.5-3 5.5-3.5 5.5-1S14 7 12 7z',
  back: 'M15 5l-7 7 7 7',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c.6-3.6 3.8-5.5 8-5.5s7.4 1.9 8 5.5z',
  lock: 'M5 11h14v10H5zM8 11V7.5a4 4 0 0 1 8 0V11M12 15v2.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
};
const Svg = ({ d, className = 'au-i' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const GoogleMark = () => (
  <svg viewBox="0 0 24 24" className="au-g" aria-hidden="true">
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.7-4.9h-4v3.1A12 12 0 0 0 12 24z" />
    <path fill="#FBBC05" d="M5.3 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.8z" />
    <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
  </svg>
);

function Field({ label, icon, error, type = 'text', reveal = false, ...input }) {
  const id = useId();
  const [shown, setShown] = useState(false);
  return (
    <div className="au-f">
      <label htmlFor={id}>{label}</label>
      <div className={`au-in${error ? ' bad' : ''}`}>
        <Svg d={I[icon]} className="au-i au-lead" />
        <input id={id} type={reveal && shown ? 'text' : type} aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-e` : undefined} {...input} />
        {reveal ? (
          <button type="button" className="au-eye" onClick={() => setShown((s) => !s)} aria-label={shown ? 'Hide password' : 'Show password'} aria-pressed={shown}>
            <Svg d={shown ? I.eyeOff : I.eye} />
          </button>
        ) : null}
      </div>
      {error ? <p className="au-err" id={`${id}-e`}>{error}</p> : null}
    </div>
  );
}

function useForm(initial, validate, onValid) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => {
      const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      setValues((s) => ({ ...s, [name]: v }));
      if (errors[name]) setErrors((s) => ({ ...s, [name]: undefined }));
    },
  });
  const submit = (e) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    const first = Object.keys(next).find((k) => next[k]);
    if (first) { e.currentTarget.querySelector(`[name="${first}"]`)?.focus(); return; }
    setBusy(true);
    onValid(values);
  };
  return { values, errors, busy, bind, submit };
}

// No backend yet: continue to the lobby.
function GoogleButton({ onDone }) {
  return (
    <>
      <button type="button" className="au-google" onClick={onDone}><GoogleMark />Continue with Google</button>
      <p className="au-or"><span>or continue with email</span></p>
    </>
  );
}

function LoginForm({ onForgot, onDone }) {
  const f = useForm({ user: '', password: '', remember: false }, (v) => ({
    user: v.user.trim() ? undefined : 'Enter your username or email',
    password: v.password ? undefined : 'Enter your password',
  }), onDone);
  return (
    <form className="au-form" onSubmit={f.submit} noValidate>
      <GoogleButton onDone={onDone} />
      <Field label="Username or email" icon="user" placeholder="Username" autoComplete="username" error={f.errors.user} {...f.bind('user')} />
      <Field label="Password" icon="lock" placeholder="Password" type="password" reveal autoComplete="current-password" error={f.errors.password} {...f.bind('password')} />
      <button type="submit" className="au-btn" disabled={f.busy}>{f.busy ? 'Logging in…' : 'Log in'}</button>
      <div className="au-row">
        <label className="au-check">
          <input type="checkbox" {...f.bind('remember')} checked={f.values.remember} value={undefined} /><i aria-hidden="true" />Remember me
        </label>
        <button type="button" className="au-link" onClick={onForgot}>Forgot my password?</button>
      </div>
    </form>
  );
}

function SignupForm({ onDone }) {
  const f = useForm({ email: '', username: '', password: '', confirm: '', referral: '', agree: false }, (v) => ({
    email: EMAIL_RE.test(v.email.trim()) ? undefined : 'Enter a valid email address',
    username: USERNAME_RE.test(v.username.trim()) ? undefined : '3–20 characters: letters, numbers, _ or .',
    password: v.password.length >= 8 ? undefined : 'Use at least 8 characters',
    confirm: v.confirm && v.confirm === v.password ? undefined : 'Passwords do not match',
    agree: v.agree ? undefined : 'Please confirm you are 18+ and accept the terms',
  }), onDone);
  return (
    <form className="au-form" onSubmit={f.submit} noValidate>
      <GoogleButton onDone={onDone} />
      <Field label="Email" icon="mail" type="email" placeholder="name@example.com" autoComplete="email" inputMode="email" error={f.errors.email} {...f.bind('email')} />
      <Field label="Username" icon="user" placeholder="Username" autoComplete="username" error={f.errors.username} {...f.bind('username')} />
      <Field label="Password" icon="lock" placeholder="Password" type="password" reveal autoComplete="new-password" error={f.errors.password} {...f.bind('password')} />
      <Field label="Confirm password" icon="lock" placeholder="Confirm password" type="password" reveal autoComplete="new-password" error={f.errors.confirm} {...f.bind('confirm')} />
      <Field label="Referral code (optional)" icon="gift" placeholder="Enter a referral code" autoComplete="off" {...f.bind('referral')} />
      <div className="au-f">
        <label className={`au-check top${f.errors.agree ? ' bad' : ''}`}>
          <input type="checkbox" {...f.bind('agree')} checked={f.values.agree} value={undefined} aria-invalid={f.errors.agree ? true : undefined} /><i aria-hidden="true" />
          <span>I am at least 18 years old and accept the <a href={LEGAL_LINKS.privacy}>Privacy Policy</a> and <a href={LEGAL_LINKS.terms}>Terms &amp; Conditions</a>.</span>
        </label>
        {f.errors.agree ? <p className="au-err">{f.errors.agree}</p> : null}
      </div>
      <button type="submit" className="au-btn" disabled={f.busy}>{f.busy ? 'Creating account…' : 'Register'}</button>
    </form>
  );
}

function ForgotForm({ onBack }) {
  const [sent, setSent] = useState(false);
  const f = useForm({ email: '' }, (v) => ({ email: EMAIL_RE.test(v.email.trim()) ? undefined : 'Enter a valid email address' }), () => setSent(true));
  return (
    <form className="au-form" onSubmit={f.submit} noValidate>
      <button type="button" className="au-back" onClick={onBack}><Svg d={I.back} />Back to log in</button>
      <h3 className="au-h3">Reset your password</h3>
      {sent ? (
        <p className="au-note" role="status"><Svg d={I.mail} />If an account exists for <b>{f.values.email.trim()}</b>, a reset link is on its way.</p>
      ) : (
        <>
          <p className="au-sub">Enter the email on your account and we&apos;ll send you a link to set a new password.</p>
          <Field label="Email" icon="mail" type="email" placeholder="name@example.com" autoComplete="email" inputMode="email" error={f.errors.email} {...f.bind('email')} />
          <button type="submit" className="au-btn">Send reset link</button>
        </>
      )}
    </form>
  );
}

/* Title, the coin act and the genie leaning on the edge of the rewards card. */
function Banner() {
  return (
    <div className="au-ban">
      <GenieCoins />
      <div className="au-copy">
        <img className="au-logo" src={AUTH_ART.logo} alt="" width={112} height={192} />
        <h2 id="au-title"><span>{AUTH_COPY.title}</span> <em>{AUTH_COPY.brand}</em></h2>
      </div>
      <div className="au-genie" aria-hidden="true"><img src={AUTH_ART.genie} alt="" width={1200} height={600} /></div>
      <div className="au-deck">
        <p className="au-kick">{AUTH_COPY.rewardsLabel}</p>
        <ul className="au-rw">
          {AUTH_COPY.rewards.map((r) => (
            <li key={r.amount}><b>{r.amount}</b> <span>{r.when}</span></li>
          ))}
        </ul>
        <p className="au-legal">{AUTH_COPY.legal}</p>
      </div>
    </div>
  );
}

/* Daily Bonus poster shown right after a successful log in / register. The poster art has no timer baked in:
   the countdown is live and lasts 24h from the first time it is shown (kept in localStorage, restarts once it runs out). */
const DAY_MS = 24 * 60 * 60 * 1000;
const DEADLINE_KEY = 'ds-daily-bonus-deadline';
function readDeadline() {
  try {
    const saved = Number(window.localStorage.getItem(DEADLINE_KEY));
    if (saved > Date.now()) return saved;
    const next = Date.now() + DAY_MS;
    window.localStorage.setItem(DEADLINE_KEY, String(next));
    return next;
  } catch { return Date.now() + DAY_MS; }
}
const two = (n) => String(n).padStart(2, '0');

function useCountdown() {
  const [left, setLeft] = useState(() => Math.max(0, readDeadline() - Date.now()));
  useEffect(() => {
    let end = readDeadline();
    const tick = () => {
      let ms = end - Date.now();
      if (ms <= 0) { end = readDeadline(); ms = end - Date.now(); }
      setLeft(Math.max(0, ms));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = Math.floor(left / 1000);
  return `${Math.floor(s / 3600)}h ${two(Math.floor((s % 3600) / 60))}m ${two(s % 60)}s`;
}

function DailyBonus({ onClose }) {
  const time = useCountdown();
  return (
    <>
      <div className="au-poster-art">
        <img src={AUTH_ART.daily} alt="Daily Bonus: 7 day gifts. Day 1 is ready, day 7 is a mystery reward." width={760} height={963} />
        <p className="au-timer">
          <Svg d={I.clock} className="au-i" />
          <span>Claim it within</span>
          <b role="timer" aria-label={`Time left: ${time}`}>{time}</b>
        </p>
        <button type="button" className="au-pclose" onClick={onClose} aria-label="Close" />
      </div>
      <button type="button" className="au-btn au-go" onClick={onClose}>Go to lobby</button>
    </>
  );
}

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function AuthModal() {
  const [view, setView] = useState(null); // 'login' | 'signup' | 'forgot' | null
  const panel = useRef(null);
  const opener = useRef(null);
  const viewRef = useRef(null);
  viewRef.current = view;
  // No auth backend yet: a valid submit goes to the Daily Bonus poster, then on to the lobby.
  const done = useCallback(() => window.setTimeout(() => setView('bonus'), 450), []);

  const close = useCallback(() => {
    if (viewRef.current === 'bonus') { signIn(); window.location.assign(AFTER_AUTH_HREF); return; }
    setView(null);
    if (HASH_VIEW[window.location.hash]) window.history.replaceState(null, '', window.location.pathname + window.location.search);
    opener.current?.focus?.();
  }, []);

  // Open from `#login` / `#signup` links and from the URL hash.
  useEffect(() => {
    const fromHash = () => { const v = HASH_VIEW[window.location.hash]; if (v) setView(v); };
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      const v = a && HASH_VIEW[a.getAttribute('href')];
      if (!v) return;
      e.preventDefault();
      opener.current = a;
      setView(v);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('hashchange', fromHash); document.removeEventListener('click', onClick); };
  }, []);

  // While open: lock page scroll, close on Escape, keep Tab inside the dialog.
  const isOpen = view !== null;
  useEffect(() => {
    if (!isOpen) return undefined;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    panel.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      const items = [...panel.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { html.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [isOpen, close]);

  useEffect(() => { if (view === 'bonus') panel.current?.focus(); }, [view]);
  // Start loading the poster while the person is still typing, so it is ready when the form is submitted.
  useEffect(() => { if (isOpen) new Image().src = AUTH_ART.daily; }, [isOpen]);

  if (!isOpen) return null;
  if (view === 'bonus') {
    return (
      <div className="au bonus" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div ref={panel} className="au-poster" role="dialog" aria-modal="true" aria-label="Daily Bonus" tabIndex={-1}>
          <DailyBonus onClose={close} />
        </div>
      </div>
    );
  }
  const tab = view === 'signup' ? 'signup' : 'login';

  return (
    <div className="au" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="au-scene" aria-hidden="true"><CoinRain /></div>
      <div ref={panel} className="au-p" role="dialog" aria-modal="true" aria-labelledby="au-title" tabIndex={-1}>
        <button type="button" className="au-x" onClick={close} aria-label="Close"><Svg d={I.close} /></button>
        <div className="au-scroll">
          <Banner />
          <div className="au-main">
            {view !== 'forgot' ? (
              <div className="au-tabs" role="tablist" aria-label="Account">
                {[['login', 'Log in'], ['signup', 'Register']].map(([id, label]) => (
                  <button key={id} type="button" role="tab" id={`au-t-${id}`} aria-selected={tab === id} aria-controls="au-body"
                    className={tab === id ? 'on' : ''} onClick={() => setView(id)}>{label}</button>
                ))}
              </div>
            ) : null}
            <div className="au-body" id="au-body" role={view !== 'forgot' ? 'tabpanel' : undefined} aria-labelledby={view !== 'forgot' ? `au-t-${tab}` : undefined}>
              {view === 'forgot' ? <ForgotForm onBack={() => setView('login')} />
                : view === 'signup' ? <SignupForm key="signup" onDone={done} />
                  : <LoginForm key="login" onForgot={() => setView('forgot')} onDone={done} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
