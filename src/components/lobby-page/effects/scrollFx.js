// Scroll magic for the Home page. Call scrollFx(mainEl) after the sections have mounted; it returns a cleanup function.
// Adds: world-gradient switching, smoke ribbon + trail puffs, smoke wipes at section borders, floating coins/gems canvas.
const reduce = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const NS = 'http://www.w3.org/2000/svg'
const WORLDS = ['sunset', 'sunset', 'stars', 'aurora', 'aurora', 'stars', 'palace', 'palace', 'aurora', 'stars', 'palace', 'water', 'water', 'mist']

export default function scrollFx(main) {
  const _reduce = reduce()
  return init(main, _reduce)
}

function init(main, reduce) {
    var root = main.closest('.hmp'); var _off = [], _t = [], _raf = 0, _dead = false, _nodes = [];
    function on(t, ev, fn, o) { t.addEventListener(ev, fn, o); _off.push(function () { t.removeEventListener(ev, fn, o); }); }
    var secs = [].slice.call(main.querySelectorAll(':scope > section, :scope > .duo'));
    secs.forEach(function (s, i) { s.dataset.w = WORLDS[Math.min(i, WORLDS.length - 1)]; });
    var layers = [].slice.call(root.querySelectorAll('.wb i'));

    /* 5 · smoke wipes at every section border */
    var wipes = secs.slice(1).map(function (s) {
      var w = document.createElement('div'); w.className = 'sw'; w.setAttribute('aria-hidden', 'true'); w.innerHTML = '<i></i><i></i><i></i>';
      main.appendChild(w); _nodes.push(w); return { el: w, sec: s, done: false };
    });

    /* 1 · ribbon */
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'rb'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<defs><radialGradient id="rbrad"><stop offset="0" stop-color="#ffe0fc" stop-opacity=".9"/><stop offset=".45" stop-color="#ff8ef0" stop-opacity=".45"/><stop offset="1" stop-color="#c06bff" stop-opacity="0"/></radialGradient></defs>' +
      '<path class="rb-g"/><path class="rb-l"/><g class="rb-ps"></g><circle class="rb-s2" r="26" fill="url(#rbrad)"/><circle class="rb-s" r="12" fill="url(#rbrad)"/>';
    main.insertBefore(svg, main.firstChild); _nodes.push(svg);
    /* back layer: smoke that drifts behind and between the cards */
    var svgB = document.createElementNS(NS, 'svg'); svgB.setAttribute('class', 'rb rb-back'); svgB.setAttribute('aria-hidden', 'true');
    svgB.innerHTML = '<g class="rb-ps"></g>'; main.insertBefore(svgB, main.firstChild); _nodes.push(svgB);
    var psB = svgB.querySelector('.rb-ps');
    var pg = svg.querySelector('.rb-g'), pl = svg.querySelector('.rb-l'), sp = svg.querySelector('.rb-s'), sp2 = svg.querySelector('.rb-s2'), ps = svg.querySelector('.rb-ps'), L = 0, LUT = [], lastP = -1, live = 0;
    function puff(x, y, big, wide, back) {
      if (reduce || live > 45) return;
      var top = main.getBoundingClientRect().top + y; if (top < -60 || top > window.innerHeight + 60) return; live++;
      var c = document.createElementNS(NS, 'circle'); c.setAttribute('class', 'rb-p'); c.setAttribute('cx', x); c.setAttribute('cy', y);
      c.setAttribute('r', wide ? 44 + Math.random() * 34 : (big ? 30 : 20) + Math.random() * 14); c.setAttribute('fill', 'url(#rbrad)');
      if (wide) c.style.setProperty('--o', .4);
      c.style.setProperty('--dx', ((Math.random() - .5) * 50) + 'px'); c.style.setProperty('--dy', (-10 - Math.random() * 34) + 'px');
      c.style.animationDuration = (1.8 + Math.random() * 1.4) + 's';
      c.addEventListener('animationend', function () { c.remove(); live--; }); (back ? psB : ps).appendChild(c);
    }

    function layout() {
      var W = main.clientWidth, H = main.scrollHeight;
      [svg, svgB].forEach(function (e) { e.setAttribute('width', W); e.setAttribute('height', H); e.setAttribute('viewBox', '0 0 ' + W + ' ' + H); });
      var m = W > 999 ? Math.max(10, (W - 1240) / 2 - 24) : 7, pts = [[W / 2, 0]];
      secs.forEach(function (s, i) {
        var y = s.offsetTop + 18, x = i % 2 ? W - m : m;
        pts.push([x, y]);
      });
      pts.push([W / 2, H]);
      var d = 'M' + pts[0][0] + ' ' + pts[0][1];
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i], dy = b[1] - a[1];
        d += ' C' + a[0] + ' ' + (a[1] + dy * .55) + ' ' + b[0] + ' ' + (b[1] - dy * .55) + ' ' + b[0] + ' ' + b[1];
        // little curl around each section title
        if (i < pts.length - 1) { var s = b[0] < W / 2 ? 1 : -1; d += ' c' + (s * 8) + ' -8 ' + (s * 14) + ' 6 ' + (s * 5) + ' 12 s' + (s * -9) + ' -6 ' + (s * -5) + ' -12'; }
      }
      pg.setAttribute('d', d); pl.setAttribute('d', d);
      L = pl.getTotalLength();
      LUT = []; for (var s2 = 0; s2 <= L; s2 += 16) LUT.push([s2, pl.getPointAtLength(s2).y]);
      [pg, pl].forEach(function (p) { p.style.strokeDasharray = L + ' ' + L; });
      wipes.forEach(function (w) { w.el.style.top = (w.sec.offsetTop - 4) + 'px'; });
      tick(true);
    }

    /* 2 · world switch + ribbon progress + wipes, all on one scroll tick */
    var cur = '', lastY = window.scrollY, vel = 0, queued = false;
    function tick(force) {
      queued = false;
      var vh = window.innerHeight, mr = main.getBoundingClientRect();
      // ribbon
      var ty = vh * .55 - mr.top, p = 1;
      if (!reduce && LUT.length) { p = 0; for (var j = 0; j < LUT.length; j++) { if (LUT[j][1] <= ty) p = LUT[j][0] / L; else break; } }
      if (L) {
        var off = L * (1 - p); pg.style.strokeDashoffset = off; pl.style.strokeDashoffset = off;
        var pt = pl.getPointAtLength(L * p); sp.setAttribute('cx', pt.x); sp.setAttribute('cy', pt.y); sp2.setAttribute('cx', pt.x); sp2.setAttribute('cy', pt.y);
        // smoke trail: drop soft puffs along the path the head just travelled
        if (lastP >= 0 && !force) {
          var dist = Math.abs(p - lastP) * L, n = Math.min(3, Math.floor(dist / 34));
          for (var k = 1; k <= n; k++) { var q = pl.getPointAtLength(L * (lastP + (p - lastP) * k / n)); puff(q.x, q.y, k === n); }
          if (n) {
            lastP = p;
            // wide drift: smoke across the page, above / between / below the cards, around the head
            var W2 = main.clientWidth, hy = pt.y;
            if (Math.random() < .5) puff(W2 * (.06 + Math.random() * .88), hy + (Math.random() - .35) * 380, false, true, true);
          }
        } else lastP = p;
      }
      // world
      var mid = vh * .5, w = secs[0].dataset.w;
      secs.forEach(function (s) { if (s.getBoundingClientRect().top < mid) w = s.dataset.w; });
      if (w !== cur || force) { cur = w; layers.forEach(function (l) { l.classList.toggle('on', l.dataset.w === w); }); }
      // wipes: play when the border passes 70% of the screen, reset when scrolled back above
      wipes.forEach(function (o) {
        var y = o.el.getBoundingClientRect().top;
        if (y < vh * .7 && !o.done) { o.done = true; o.el.classList.remove('go'); void o.el.offsetWidth; o.el.classList.add('go'); }
        else if (y > vh * .95 && o.done) { o.done = false; o.el.classList.remove('go'); }
      });
    }
    on(window, 'scroll', function () {
      var y = window.scrollY; vel += (y - lastY); lastY = y;
      if (!queued) { queued = true; requestAnimationFrame(function () { tick(false); }); }
    }, { passive: true });
    if (!reduce) _t.push(setInterval(function () { if (!document.hidden && L) { var pt = pl.getPointAtLength(L * Math.max(0, lastP)); puff(pt.x + (Math.random() - .5) * 10, pt.y, false); puff(main.clientWidth * (.06 + Math.random() * .88), pt.y + (Math.random() - .35) * 380, false, true, Math.random() < .6); } }, 420));
    on(window, 'resize', layout);
    layout(); _t.push(setTimeout(layout, 600), setTimeout(layout, 2000));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!_dead) layout(); });

    /* 3 · coins & gems drifting upward; scrolling pushes them past like wind */
    var cv = root.querySelector('.wc'); if (!cv || reduce) return cleanup;
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), CW, CH, parts = [];
    function size() {
      CW = window.innerWidth; CH = Math.min(window.innerHeight, 1100);
      cv.width = CW * dpr; cv.height = CH * dpr; cv.style.height = CH + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size(); on(window, 'resize', size);
    var N = CW > 999 ? 34 : 22;
    for (var i = 0; i < N; i++) parts.push(mk(true));
    function mk(any) {
      var z = Math.random();
      return { x: Math.random() * CW, y: any ? Math.random() * CH : CH + 20, z: z, r: 3 + z * 7, s: .15 + z * .45, a: .25 + z * .45,
        gem: Math.random() < .3, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .04, sw: Math.random() * 6.28 };
    }
    function coin(o) {
      var g = ctx.createRadialGradient(o.x - o.r * .35, o.y - o.r * .35, o.r * .1, o.x, o.y, o.r);
      g.addColorStop(0, '#fff6cf'); g.addColorStop(.45, '#ffcf5a'); g.addColorStop(1, '#a8680a');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(o.x, o.y, o.r * Math.abs(Math.cos(o.rot)) + .6, o.r, 0, 0, 6.283); ctx.fill();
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
