'use client';

import { useState } from 'react';
import { USER, US_STATES } from '../data.js';
import { Card, Field, useNote } from './ui.jsx';

const FIELDS = ['firstName', 'lastName', 'dob', 'phone', 'address', 'city', 'state', 'zip'];

export default function ProfileTab() {
  const [v, setV] = useState(() => Object.fromEntries(FIELDS.map((k) => [k, USER[k]])));
  const [errors, setErrors] = useState({});
  const [note, showNote] = useNote();

  const set = (k) => (e) => { setV((p) => ({ ...p, [k]: e.target.value })); setErrors((p) => ({ ...p, [k]: '' })); };
  const done = FIELDS.filter((k) => v[k].trim()).length;
  const pct = Math.round((done / FIELDS.length) * 100);

  const save = (e) => {
    e.preventDefault();
    const err = {};
    if (!v.firstName.trim()) err.firstName = 'First name is required';
    if (!v.lastName.trim()) err.lastName = 'Last name is required';
    if (v.zip && !/^\d{5}$/.test(v.zip)) err.zip = 'Enter a 5-digit ZIP code';
    if (v.phone && v.phone.replace(/\D/g, '').length < 10) err.phone = 'Enter a valid phone number';
    setErrors(err);
    if (!Object.keys(err).length) showNote('Profile saved');
  };

  return (
    <form className="ac-stack" onSubmit={save} noValidate>
      <Card className="ac-prog">
        <div className="ac-prog-top"><b>Profile completion</b><span>{pct}%</span></div>
        <i className="ac-bar" role="progressbar" aria-label="Profile completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow={pct}><u style={{ width: `${pct}%` }} /></i>
        <p className="ac-cs">A complete profile is needed before KYC verification and redemptions.</p>
      </Card>

      <Card title="Account">
        <div className="ac-row">
          <Field label="Username" id="pf-user" hint="Your username can’t be changed"><input id="pf-user" className="ac-in" value={USER.username} readOnly /></Field>
          <Field label="Email" id="pf-mail" hint="Contact support to change your email"><input id="pf-mail" className="ac-in" value={USER.email} readOnly /></Field>
        </div>
      </Card>

      <Card title="Personal details">
        <div className="ac-row">
          <Field label="First name" id="pf-fn" error={errors.firstName}><input id="pf-fn" className="ac-in" value={v.firstName} onChange={set('firstName')} autoComplete="given-name" /></Field>
          <Field label="Last name" id="pf-ln" error={errors.lastName}><input id="pf-ln" className="ac-in" value={v.lastName} onChange={set('lastName')} autoComplete="family-name" placeholder="Enter last name" /></Field>
        </div>
        <div className="ac-row">
          <Field label="Date of birth" id="pf-dob"><input id="pf-dob" type="date" className="ac-in" value={v.dob} onChange={set('dob')} autoComplete="bday" /></Field>
          <Field label="Phone" id="pf-ph" error={errors.phone}><input id="pf-ph" type="tel" className="ac-in" value={v.phone} onChange={set('phone')} autoComplete="tel" placeholder="(555) 000-0000" /></Field>
        </div>
      </Card>

      <Card title="Address">
        <Field label="Street address" id="pf-ad"><input id="pf-ad" className="ac-in" value={v.address} onChange={set('address')} autoComplete="street-address" placeholder="123 Main St" /></Field>
        <div className="ac-row three">
          <Field label="City" id="pf-ci"><input id="pf-ci" className="ac-in" value={v.city} onChange={set('city')} autoComplete="address-level2" /></Field>
          <Field label="State" id="pf-st">
            <select id="pf-st" className="ac-in" value={v.state} onChange={set('state')}>
              <option value="">Select</option>
              {US_STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="ZIP code" id="pf-zip" error={errors.zip}><input id="pf-zip" className="ac-in" value={v.zip} onChange={set('zip')} inputMode="numeric" maxLength={5} autoComplete="postal-code" /></Field>
        </div>
      </Card>

      <div className="ac-actions">
        {note}
        <button type="submit" className="ac-btn gold">Save changes</button>
      </div>
    </form>
  );
}
