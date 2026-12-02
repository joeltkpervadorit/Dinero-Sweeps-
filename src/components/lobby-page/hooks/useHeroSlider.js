'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

// Snap-scroll hero: dots, autoplay every 5.2s (pauses on touch / hover / hidden tab), keeps `cur` in sync with swipes.
export default function useHeroSlider(count, interval = 5200) {
  const track = useRef(null)
  const [cur, setCur] = useState(0)
  const curRef = useRef(0)
  const hold = useRef(false)
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const go = useCallback((i) => {
    const tr = track.current; if (!tr) return
    i = (i + count) % count
    curRef.current = i; setCur(i)
    const s = tr.children
    tr.scrollTo({ left: s[i].offsetLeft - s[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' })
  }, [count, reduce])

  useEffect(() => {
    const tr = track.current; if (!tr) return
    let st, rel
    const onScroll = () => {
      clearTimeout(st)
      st = setTimeout(() => {
        let best = 0, bd = 1e9
        ;[...tr.children].forEach((s, j) => { const d = Math.abs(s.offsetLeft - tr.children[0].offsetLeft - tr.scrollLeft); if (d < bd) { bd = d; best = j } })
        curRef.current = best; setCur(best)
      }, 80)
    }
    const down = () => { hold.current = true }
    const up = () => { rel = setTimeout(() => { hold.current = false }, 2500) }
    const enter = (e) => { if (e.pointerType === 'mouse') hold.current = true }
    const leave = () => { hold.current = false }
    tr.addEventListener('scroll', onScroll, { passive: true })
    tr.addEventListener('pointerdown', down, { passive: true })
    tr.addEventListener('pointerup', up, { passive: true })
    tr.addEventListener('pointerenter', enter)
    tr.addEventListener('pointerleave', leave)
    const iv = reduce ? null : setInterval(() => { if (!hold.current && !document.hidden) go(curRef.current + 1) }, interval)
    return () => {
      clearTimeout(st); clearTimeout(rel); iv && clearInterval(iv)
      tr.removeEventListener('scroll', onScroll); tr.removeEventListener('pointerdown', down); tr.removeEventListener('pointerup', up)
      tr.removeEventListener('pointerenter', enter); tr.removeEventListener('pointerleave', leave)
    }
  }, [go, interval, reduce])

  return { track, cur, go }
}
