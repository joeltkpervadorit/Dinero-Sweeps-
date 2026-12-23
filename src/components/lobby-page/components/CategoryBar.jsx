'use client'

import { useEffect, useRef, useState } from 'react'
import Sprite from './Sprite'
import Icon from './Icon'
import { CATEGORIES } from '../data/home'

// Category rail shown under the hero: [search] | Lobby · Slots · Live · ...
// The search button expands into an input over the rail; Enter calls onSearch(query), Esc / ✕ closes it.
export default function CategoryBar({ active = 'Lobby', onSearch }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const input = useRef(null)
  const rail = useRef(null)

  useEffect(() => { if (open) input.current?.focus() }, [open])
  // keep the active chip in view on small screens
  useEffect(() => {
    const el = rail.current?.querySelector('[aria-current]')
    if (el && rail.current) rail.current.scrollLeft = el.offsetLeft - rail.current.offsetLeft - 14
  }, [active])

  const close = () => { setOpen(false); setQ('') }
  const submit = (e) => { e.preventDefault(); if (q.trim()) onSearch?.(q.trim()) }

  return (
    <div className={`cb${open ? ' cb-on' : ''}`}>
      <p className="cb-note">No purchase required to participate in the sweepstakes. Void where prohibited by law.</p>
      <div className="cb-in">
        <button className="cb-se" type="button" aria-label="Search games" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="search" /><span>Search games...</span></button>
        <form className="cb-f" role="search" onSubmit={submit} hidden={!open}>
          <input ref={input} type="search" placeholder="Search games or providers…" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && close()} aria-label="Search games or providers" />
          <button className="cb-x" type="button" aria-label="Close search" onClick={close}><Icon name="close" /></button>
        </form>
        <nav className="cb-r" ref={rail} aria-label="Categories" hidden={open}>
          {CATEGORIES.map(([label, href, icon]) => (
            <a key={label} href={href} aria-current={label === active ? 'page' : undefined}>
              <span className="cb-it"><Sprite kind="i" i={icon} className="cb-ic" /></span><span className="cb-l">{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
