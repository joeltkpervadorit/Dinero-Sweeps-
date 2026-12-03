// Scroll magic for the Home page. Call scrollFx(mainEl) after the sections have mounted; it returns a cleanup function.
// Adds: floating coins/gems canvas.
const reduce = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function scrollFx(main) {
  const _reduce = reduce()
  return init(main, _reduce)
}

function init(main, reduce) {
    var root = main.closest('.hmp'); var _off = [], _t = [], _raf = 0, _dead = false, _nodes = [];
    function on(t, ev, fn, o) { t.addEventListener(ev, fn, o); _off.push(function () { t.removeEventListener(ev, fn, o); }); }
    // scroll speed feeds the coins' "wind"
    var lastY = window.scrollY, vel = 0;
    on(window, 'scroll', function () { var y = window.scrollY; vel += (y - lastY); lastY = y; }, { passive: true });

    /* 3 · coins & gems drifting upward; scrolling pushes them past like wind */
    var cv = root.querySelector('.wc'); if (!cv || reduce) return cleanup;
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), CW, CH, parts = [];
    function size() {
      CW = window.innerWidth; CH = Math.min(window.innerHeight, 1100);
      cv.width = CW * dpr; cv.height = CH * dpr; cv.style.height = CH + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size(); on(window, 'resize', size);
    var N = CW > 999 ? 28 : 14;
    for (var i = 0; i < N; i++) parts.push(mk(true));
    function mk(any) {
      var z = Math.random();
      return { x: Math.random() * CW, y: any ? Math.random() * CH : CH + 20, z: z, r: 3 + z * 7, s: .15 + z * .45, a: .25 + z * .45,
        gem: Math.random() < .3, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .04, sw: Math.random() * 6.28 };
    }
    // the coin is drawn once into a small sprite and stamped each frame (a new radial gradient per coin per frame was the cost)
    var CR = 20, cs = document.createElement('canvas'); cs.width = cs.height = CR * 2;
    (function () {
      var c = cs.getContext('2d'), g = c.createRadialGradient(CR * .65, CR * .65, CR * .1, CR, CR, CR);
      g.addColorStop(0, '#fff6cf'); g.addColorStop(.45, '#ffcf5a'); g.addColorStop(1, '#a8680a');
      c.fillStyle = g; c.beginPath(); c.arc(CR, CR, CR, 0, 6.283); c.fill();
    })();
    function coin(o) {
      var w = o.r * Math.abs(Math.cos(o.rot)) + .6;
      ctx.drawImage(cs, o.x - w, o.y - o.r, w * 2, o.r * 2);
    }
    function gem(o) {
      ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot); ctx.fillStyle = 'rgba(254,73,243,.95)';
      ctx.beginPath(); ctx.moveTo(0, -o.r); ctx.lineTo(o.r * .7, 0); ctx.lineTo(0, o.r); ctx.lineTo(-o.r * .7, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,220,250,.9)'; ctx.beginPath(); ctx.moveTo(0, -o.r); ctx.lineTo(o.r * .35, -o.r * .1); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    var wind = 0;
    (function frame() {
      if (_dead) return; _raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      wind = wind * .9 + vel * .1; vel = 0;
      ctx.clearRect(0, 0, CW, CH);
      for (var i = 0; i < parts.length; i++) {
        var o = parts[i];
        o.y -= o.s + Math.max(-6, Math.min(14, wind)) * (.15 + o.z * .5);
        o.sw += .01; o.x += Math.sin(o.sw) * .2; o.rot += o.vr + Math.abs(wind) * .002;
        if (o.y < -20) { parts[i] = mk(false); continue; }
        if (o.y > CH + 30) { o.y = -10; }
        ctx.globalAlpha = o.a; o.gem ? gem(o) : coin(o);
      }
      ctx.globalAlpha = 1;
    })();
  function cleanup() {
    _dead = true; _off.forEach(function (f) { f(); }); _t.forEach(clearInterval); _t.forEach(clearTimeout); cancelAnimationFrame(_raf);
    _nodes.forEach(function (n) { n.remove(); });
  }
  return cleanup;
}
