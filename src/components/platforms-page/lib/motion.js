/* Scroll motion for /platforms, matching the landing choreography (landing-page/lib/motion.js):
   section headlines rise line by line, the "How it works" line draws itself as you scroll and each step lands.
   GSAP is loaded after hydration (same reason as LandingEffects). Nothing runs for reduced-motion visitors, and the
   page is fully readable without it. Returns a disposer that reverts every tween and ScrollTrigger. */
export function initPlatformsMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  let cancelled = false;
  let mm = null;

  import('@/components/landing-page/lib/gsap-setup.js').then(() => {
    const root = document.querySelector('.pg');
    if (cancelled || !root || !window.gsap) return;
    const { gsap } = window;
    const E = 'power3.out';
    const $ = (sel, ctx = root) => Array.from(ctx.querySelectorAll(sel));

    mm = gsap.matchMedia();
    mm.add({ desk: '(min-width: 1000px)', mob: '(max-width: 999.98px)' }, (c) => {
      const { desk } = c.conditions;

      /* section headlines: each line slides up out of its mask */
      $('.pg-games .h2, .pg-how .h2').forEach((h) => {
        gsap.from($('.ln>i', h), { yPercent: 115, duration: 1, ease: 'power4.out', stagger: 0.1, scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
      });

      /* how it works: the line draws itself, each move lands */
      const line = root.querySelector('.pg-how .stl b');
      if (line) {
        gsap.fromTo(line, desk ? { scaleX: 0 } : { scaleY: 0 },
          { scaleX: 1, scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.pg-how .stp', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });
      }
      $('.pg-how .st').forEach((s) => {
        gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 80%', once: true } })
          .from($('.stn', s), { scale: 0, duration: 0.5, ease: 'back.out(2.5)' })
          .from($('.st-big', s), { xPercent: -30, opacity: 0, duration: 0.8, ease: E }, 0.05)
          .from($('.st-im', s), { scale: 0.6, rotation: 10, opacity: 0, duration: 0.9, ease: 'back.out(1.6)' }, 0.1)
          .fromTo($('.h3, .stu li, .btn', s), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: E, stagger: 0.06, clearProps: 'transform,opacity' }, 0.25);
      });
    }, root);
  });

  return () => { cancelled = true; if (mm) mm.revert(); };
}
