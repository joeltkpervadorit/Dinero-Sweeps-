'use client';

import { useState } from 'react';
import AcIcon from '../Icon.jsx';
import { KYC_STEPS } from '../data.js';
import { Card } from './ui.jsx';

const STATUS = { done: ['Verified', 'check'], pending: ['In progress', 'clock'], todo: ['Required', 'upload'] };

function Drop({ id, label, hint, file, onFile }) {
  return (
    <label className={`ac-drop${file ? ' has' : ''}`} htmlFor={id}>
      <input id={id} type="file" accept="image/*,.pdf" onChange={(e) => onFile(e.target.files?.[0] || null)} />
      <AcIcon name={file ? 'file' : 'upload'} />
      <b>{file ? file.name : label}</b>
      <small>{file ? `${(file.size / 1024).toFixed(0)} KB · tap to replace` : hint}</small>
    </label>
  );
}

export default function KycTab() {
  const [docType, setDocType] = useState('passport');
  const [files, setFiles] = useState({ front: null, back: null, selfie: null, address: null });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');

  const setFile = (k) => (f) => { setFiles((p) => ({ ...p, [k]: f })); setErr(''); };
  const needsBack = docType !== 'passport';
  const doneCount = KYC_STEPS.filter((s) => s.status === 'done').length;

  const submit = (e) => {
    e.preventDefault();
    if (!files.front || (needsBack && !files.back) || !files.selfie) { setErr('Please upload every required document.'); return; }
    setSent(true);
  };

  return (
    <div className="ac-stack">
      <Card className="ac-kyc-sum">
        <span className="ac-kyc-ring" style={{ '--p': doneCount / KYC_STEPS.length }}><b>{doneCount}/{KYC_STEPS.length}</b></span>
        <div>
          <h3 className="ac-ct">Verify your identity</h3>
          <p className="ac-cs">Verification is required before you can redeem Sweeps Coins. It usually takes less than 24 hours.</p>
        </div>
      </Card>

      <ol className="ac-steps">
        {KYC_STEPS.map((s) => {
          const [label, icon] = STATUS[s.status];
          return (
            <li key={s.id} className={`ac-step ${s.status}`}>
              <span className="ac-step-i"><AcIcon name={icon} /></span>
              <div><b>{s.title}</b><p>{s.text}</p></div>
              <em>{label}</em>
            </li>
          );
        })}
      </ol>

      {sent ? (
        <Card className="ac-done">
          <span className="ac-done-i"><AcIcon name="clock" /></span>
          <h3 className="ac-ct">Documents submitted</h3>
          <p className="ac-cs">Thanks! Our team is reviewing your documents. We’ll email you once your account is verified.</p>
        </Card>
      ) : (
        <Card title="Upload documents" sub="Clear colour photos or PDF, max 10 MB each. All four corners must be visible.">
          <form onSubmit={submit} noValidate>
            <div className="ac-seg" role="radiogroup" aria-label="Document type">
              {[['passport', 'Passport'], ['license', 'Driver’s licence'], ['id', 'State ID']].map(([id, l]) => (
                <button key={id} type="button" role="radio" aria-checked={docType === id} className={docType === id ? 'on' : ''} onClick={() => setDocType(id)}>{l}</button>
              ))}
            </div>
            <div className="ac-drops">
              <Drop id="kyc-front" label={needsBack ? 'Front of document' : 'Photo page'} hint="JPG, PNG or PDF" file={files.front} onFile={setFile('front')} />
              {needsBack ? <Drop id="kyc-back" label="Back of document" hint="JPG, PNG or PDF" file={files.back} onFile={setFile('back')} /> : null}
              <Drop id="kyc-selfie" label="Selfie holding your ID" hint="Face and ID clearly visible" file={files.selfie} onFile={setFile('selfie')} />
              <Drop id="kyc-addr" label="Proof of address (optional)" hint="Bill or bank statement" file={files.address} onFile={setFile('address')} />
            </div>
            {err ? <p className="ac-f-err" role="alert">{err}</p> : null}
            <div className="ac-actions"><button type="submit" className="ac-btn gold">Submit for review</button></div>
          </form>
        </Card>
      )}
    </div>
  );
}
