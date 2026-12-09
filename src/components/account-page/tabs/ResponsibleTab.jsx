'use client';

import { useState } from 'react';
import AcIcon from '../Icon.jsx';
import { BREAK_OPTIONS, LIMIT_OPTIONS, REMINDER_OPTIONS } from '../data.js';
import { Card, Field, Toggle, useNote } from './ui.jsx';

export default function ResponsibleTab() {
  const [limits, setLimits] = useState({ daily: 'No limit', weekly: 'No limit', monthly: 'No limit' });
  const [reminder, setReminder] = useState('Off');
  const [realityCheck, setRealityCheck] = useState(false);
  const [brk, setBrk] = useState('24h');
  const [confirm, setConfirm] = useState(null); // 'break' | 'exclude'
  const [paused, setPaused] = useState('');
  const [limitNote, showLimitNote] = useNote();
  const [note, showNote] = useNote();

  const setLimit = (k) => (e) => setLimits((p) => ({ ...p, [k]: e.target.value }));

  const apply = () => {
    if (confirm === 'break') setPaused(`Your account is on a ${BREAK_OPTIONS.find(([id]) => id === brk)[1]} break.`);
    else setPaused('Self-exclusion request received. Our support team will contact you by email.');
    setConfirm(null);
  };

  return (
    <div className="ac-stack">
      <Card className="ac-rg-intro">
        <span className="ac-rg-i"><AcIcon name="heart" /></span>
        <div>
          <h3 className="ac-ct">Play for fun, stay in control</h3>
          <p className="ac-cs">Set limits, take a break, or talk to someone. These tools are here whenever you need them.</p>
        </div>
      </Card>

      <Card title="Purchase limits" sub="Limit how much you can spend on Gold Coin packages. Lower limits apply right away; higher limits after 24 hours.">
        <div className="ac-row three">
          {[['daily', 'Daily'], ['weekly', 'Weekly'], ['monthly', 'Monthly']].map(([k, l]) => (
            <Field key={k} label={l} id={`rg-${k}`}>
              <select id={`rg-${k}`} className="ac-in" value={limits[k]} onChange={setLimit(k)}>{LIMIT_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
            </Field>
          ))}
        </div>
        <div className="ac-actions">{limitNote}<button type="button" className="ac-btn gold" onClick={() => showLimitNote('Limits saved')}>Save limits</button></div>
      </Card>

      <Card title="Session reminders">
        <div className="ac-line">
          <div><b>Reality check</b><small>Show a pop-up with your session time and activity.</small></div>
          <Toggle on={realityCheck} onChange={(on) => { setRealityCheck(on); showNote(on ? 'Reality check on' : 'Reality check off'); }} label="Reality check" />
        </div>
        <Field label="Remind me" id="rg-rem">
          <select id="rg-rem" className="ac-in" value={reminder} onChange={(e) => { setReminder(e.target.value); showNote('Reminder updated'); }}>{REMINDER_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
        </Field>
        {note}
      </Card>

      {paused ? (
        <Card className="ac-done">
          <span className="ac-done-i"><AcIcon name="clock" /></span>
          <h3 className="ac-ct">Request received</h3>
          <p className="ac-cs">{paused}</p>
        </Card>
      ) : (
        <div className="ac-row">
          <Card title="Take a break" sub="Pause your account for a short time. You can’t log in to play until it ends.">
            <div className="ac-seg" role="radiogroup" aria-label="Break length">
              {BREAK_OPTIONS.map(([id, l]) => <button key={id} type="button" role="radio" aria-checked={brk === id} className={brk === id ? 'on' : ''} onClick={() => setBrk(id)}>{l}</button>)}
            </div>
            <button type="button" className="ac-btn ghost" onClick={() => setConfirm('break')}>Start break</button>
          </Card>
          <Card title="Self-exclusion" sub="Close your account for 6 months or longer. This can’t be undone early.">
            <button type="button" className="ac-btn danger" onClick={() => setConfirm('exclude')}>Request self-exclusion</button>
          </Card>
        </div>
      )}

      {confirm ? (
        <div className="ac-confirm" role="alertdialog" aria-modal="true" aria-labelledby="rg-cf-t">
          <div className="ac-confirm-box">
            <h3 id="rg-cf-t">{confirm === 'break' ? 'Start your break?' : 'Request self-exclusion?'}</h3>
            <p>{confirm === 'break' ? 'You won’t be able to play until the break ends.' : 'Your account will be closed for at least 6 months.'}</p>
            <div className="ac-confirm-acts">
              <button type="button" className="ac-btn ghost" onClick={() => setConfirm(null)}>Cancel</button>
              <button type="button" className={`ac-btn ${confirm === 'break' ? 'gold' : 'danger'}`} onClick={apply} autoFocus>Confirm</button>
            </div>
          </div>
        </div>
      ) : null}

      <Card title="Need to talk?" sub="Free, confidential help is available 24/7.">
        <ul className="ac-help">
          <li><AcIcon name="phone" /><div><b>National Problem Gambling Helpline</b><small>1-800-GAMBLER</small></div></li>
          <li><AcIcon name="link" /><div><b>NCPG</b><small>ncpgambling.org</small></div></li>
        </ul>
      </Card>
    </div>
  );
}
