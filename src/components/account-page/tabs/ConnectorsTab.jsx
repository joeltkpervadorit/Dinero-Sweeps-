'use client';

import { useState } from 'react';
import { CONNECTORS } from '../data.js';
import { Card, useNote } from './ui.jsx';

const LOGO = {
  google: <><path fill="#4285f4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" /><path fill="#34a853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" /><path fill="#fbbc05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2z" /><path fill="#ea4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6z" /></>,
  facebook: <path fill="#fff" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" />,
  apple: <path fill="#111" d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.9-.8-3.1-.8A4.6 4.6 0 0 0 4.5 9.6c-1.7 2.9-.4 7.2 1.2 9.5.8 1.1 1.7 2.4 2.9 2.4 1.2-.1 1.6-.8 3-.8s1.8.8 3.1.8 2-1.2 2.8-2.3c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.4-.9-2.4-4zM14.2 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z" />,
  x: <path fill="#111" d="M17.5 3.5h3l-6.6 7.5 7.8 9.5h-6.1l-4.8-5.8-5.5 5.8h-3l7-7.9-7.4-9.1h6.2l4.3 5.3zm-1 15.3h1.7L7.6 5.1H5.8z" />,
};

export default function ConnectorsTab() {
  const [linked, setLinked] = useState(() => Object.fromEntries(CONNECTORS.map((c) => [c.id, c.linked])));
  const [note, showNote] = useNote();
  const count = Object.values(linked).filter(Boolean).length;

  const toggle = (c) => {
    if (linked[c.id] && count === 1) { showNote('Keep at least one sign-in method, or set a password first'); return; }
    setLinked((p) => ({ ...p, [c.id]: !p[c.id] }));
    showNote(linked[c.id] ? `${c.name} disconnected` : `${c.name} connected`);
  };

  return (
    <div className="ac-stack">
      <Card title="Linked accounts" sub="Connect a social account to sign in faster. We never post anything without your permission.">
        <ul className="ac-conn">
          {CONNECTORS.map((c) => (
            <li key={c.id}>
              <span className="ac-logo" style={{ background: c.color }}><svg viewBox="0 0 24 24" aria-hidden="true">{LOGO[c.id]}</svg></span>
              <div><b>{c.name}</b><small>{linked[c.id] ? 'Connected' : c.text}</small></div>
              <button type="button" className={`ac-btn sm ${linked[c.id] ? 'ghost' : 'gold'}`} onClick={() => toggle(c)}>{linked[c.id] ? 'Disconnect' : 'Connect'}</button>
            </li>
          ))}
        </ul>
        {note}
      </Card>
    </div>
  );
}
