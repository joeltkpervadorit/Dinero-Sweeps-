/* Redemption amount: big numeric input (decimal keypad on phones). The available balance is shown in the main app
   once the player is logged in. */
export default function AmountField({ id, value, onChange }) {
  return (
    <div className="rd-amt">
      <div className="rd-amt-top">
        <label className="rd-lbl" htmlFor={id}>Amount to redeem</label>
      </div>
      <div className="rd-amt-box">
        <input
          id={id}
          className="rd-amt-in"
          inputMode="decimal"
          autoComplete="off"
          enterKeyHint="done"
          placeholder="0.00"
          value={value}
          aria-describedby={`${id}-hint`}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))}
        />
        <span className="rd-amt-u">RSC</span>
      </div>
      <p className="rd-amt-hint" id={`${id}-hint`}>
        <span>Available <b>Log in to see</b></span>
      </p>
    </div>
  );
}
