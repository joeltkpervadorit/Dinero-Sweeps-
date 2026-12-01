'use client';

import { useState } from 'react';
import AmountField from '@/components/redeem-page/components/AmountField.jsx';
import RedeemIcon from '@/components/redeem-page/components/RedeemIcon.jsx';
import { LOGIN_HREF, SIGNUP_HREF } from '@/components/redeem-page/lib/redeem.js';

/* Card / bank redeem form (UI only): payout account step and amount, with account-bound actions handing off to
   log in. Nothing is submitted from this page. */
export default function RedeemForm() {
  const [amount, setAmount] = useState('');
  const toLogin = (e) => { e.preventDefault(); window.location.assign(LOGIN_HREF); };

  return (
    <form className="rd-form" onSubmit={toLogin} noValidate>
      <p className="rd-step"><b>1</b>Payout account</p>
      <a className="rd-add" href={LOGIN_HREF}>
        <span className="rd-add-i" aria-hidden="true"><RedeemIcon name="lock" /></span>
        <span><b>Log in to choose a payout account</b><small>Link a debit card or bank account once, then redeem any time.</small></span>
        <RedeemIcon name="chevR" />
      </a>

      <p className="rd-step"><b>2</b>Amount</p>
      <AmountField id="rd-amt" value={amount} onChange={setAmount} />

      <div className="rd-submit">
        <div className="rd-submit-row">
          <p className="rd-sum">
            <small>New here?</small>
            <a className="rd-sum-l" href={SIGNUP_HREF}>Sign up</a>
          </p>
          <button type="submit" className="btn rd-go"><RedeemIcon name="lock" />Log in to redeem</button>
        </div>
      </div>
    </form>
  );
}
