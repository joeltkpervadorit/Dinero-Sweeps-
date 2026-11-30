import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { ROUTES } from '@/components/arcade/data/arcade.js';

/* Spin Wheel promo (start-page side panel + "Spin the Wheel" feature copy). The wheel turns slowly and
   speeds up on hover. */
export default function SpinWheelBanner() {
  return (
    <section className="ar-sw ar-rv" aria-labelledby="ar-sw-h">
      <div className="ar-sw-tx">
        <span className="kick">Spin Wheel</span>
        <h2 className="ar-sw-t" id="ar-sw-h">Spin &amp; win <em>2 SC free</em> on sign up</h2>
        <p className="lead">Come back every day for a free spin. No purchase needed. Every spin is a chance to boost your rewards.</p>
        <a className="btn" href={ROUTES.signup}>Sign Up <ArcadeIcon name="arrow" /></a>
      </div>
      <div className="ar-sw-art" aria-hidden="true">
        <span className="ar-sw-halo" />
        <img className="ar-sw-wh" src="/assets/icon-spin-wheel-wheel.webp" alt="" width="260" height="260" loading="lazy" />
        <img className="ar-sw-pt" src="/assets/icon-spin-wheel-pointer.webp" alt="" width="260" height="260" loading="lazy" />
      </div>
    </section>
  );
}
