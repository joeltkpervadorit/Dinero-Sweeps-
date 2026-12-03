'use client'

import { useEffect } from 'react'

// Staggered section reveal. Adds `.mo-on` to the page root and `.in` to each `.hs` section as it scrolls into view.
export default function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current; if (!root) return
    root.querySelectorAll('.hs-tr, .hp, .pg, .mz, .lb-top, .lb-t').forEach((tr) =>
      [...tr.children].forEach((c, i) => { c.style.setProperty('--i', Math.min(i, 9)); c.style.setProperty('--r', (i % 2 ? 3 : -3) + 'deg') }))
    const secs = [...root.querySelectorAll('.hs')]
    // Freeze looping CSS animations in blocks that are off screen (`.zz` → animation-play-state:paused). The page has
    // dozens of infinite animations; letting them all run while invisible is the main source of scroll jank on phones.
    let pause
    if ('IntersectionObserver' in window) {
      pause = new IntersectionObserver((en) => en.forEach((e) => e.target.classList.toggle('zz', !e.isIntersecting)), { rootMargin: '200px 0px' })
      root.querySelectorAll('main > *, footer').forEach((el) => pause.observe(el))
    }
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return () => pause?.disconnect()
    root.classList.add('mo-on')
    const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.15 })
    secs.forEach((s) => io.observe(s))
    // safety net: never leave a visible section hidden
    const t = setTimeout(() => secs.forEach((s) => { const r = s.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) s.classList.add('in') }), 1500)
    return () => { io.disconnect(); pause?.disconnect(); clearTimeout(t); root.classList.remove('mo-on') }
  }, [rootRef])
}
