import './loader.css';

/* Full-screen loading screen: neon logo, spinning coin ring and a sweeping bar. Self-contained (lives outside `.ds`),
   used by app/loading.js, the session gate and RouteLoader. `overlay` fixes it on top of the current page; `out` fades it away. */
export default function Loader({ overlay = false, out = false, label = 'Loading' }) {
  return (
    <div className={`ldr${overlay ? ' ldr-ov' : ''}${out ? ' ldr-out' : ''}`} role="status" aria-live="polite" aria-label={label}>
      <div className="ldr-in">
        <div className="ldr-ring" aria-hidden="true">
          <i className="ldr-arc" />
          <img src="/assets/logo-neon.png" alt="" width={460} height={316} />
        </div>
        <div className="ldr-bar" aria-hidden="true"><i /></div>
        <p className="ldr-tx" aria-hidden="true">{label}<span>.</span><span>.</span><span>.</span></p>
      </div>
    </div>
  );
}
