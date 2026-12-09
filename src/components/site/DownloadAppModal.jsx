'use client';

import { useEffect, useState } from 'react';
import '@/components/site/download-modal.css';

/* "Download App" popup from the side menu. There is no native app yet: it says so and shows how to add the site
   to the home screen, with a "notify me" email field (UI only). */
export default function DownloadAppModal({ open, onClose }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const key = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr('Enter a valid email address'); return; }
    setSent(true);
  };

  return (
    <div className="dl" role="dialog" aria-modal="true" aria-labelledby="dl-t">
      <div className="dl-bd" onClick={onClose} />
      <div className="dl-box">
        <button type="button" className="dl-x" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <img className="dl-art" src="/lobby/ui/lamp.webp" alt="" width={120} height={120} />
        <span className="dl-tag">Coming soon</span>
        <h2 id="dl-t">Dinero Sweeps App</h2>
        <p>Our iOS and Android apps are on the way. Until then, add Dinero Sweeps to your home screen for one-tap access.</p>

        <ol className="dl-steps">
          <li><b>iPhone:</b> tap <em>Share</em> in Safari, then <em>Add to Home Screen</em>.</li>
          <li><b>Android:</b> tap the <em>⋮</em> menu in Chrome, then <em>Install app</em>.</li>
        </ol>

        <div className="dl-stores" aria-hidden="true">
          <span>App Store</span><span>Google Play</span>
        </div>

        {sent ? (
          <p className="dl-ok" role="status">Thanks! We’ll email you when the app launches.</p>
        ) : (
          <form className="dl-form" onSubmit={submit} noValidate>
            <input type="email" placeholder="Email me when it’s ready" aria-label="Email" value={email} onChange={(e) => { setEmail(e.target.value); setErr(''); }} />
            <button type="submit">Notify me</button>
            {err ? <small role="alert">{err}</small> : null}
          </form>
        )}
      </div>
    </div>
  );
}
