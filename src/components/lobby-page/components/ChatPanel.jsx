'use client'

import { useEffect, useRef, useState } from 'react'
import Sprite from './Sprite'

// Support panel opened from the bottom bar's "Chat" item. No support backend yet: messages and tickets stay
// in local state and get an automatic reply. FAQ content lives in TOPICS below.
const TOPICS = {
  'Get Started': [
    ['How do I create an account?', 'Tap Sign Up, enter your details and verify your email. It only takes a minute.'],
    ['Is Dinero Sweeps free to play?', 'Yes. You can play with free Gold Coins. No purchase is necessary to play or win.'],
  ],
  'Collect Sweeps': [
    ['How do I get Sweep Coins?', 'You get free Sweep Coins as a bonus with Gold Coin packages, from daily rewards and from promotions.'],
    ['Can I get Sweep Coins for free?', 'Yes. Claim daily rewards, join promotions or use a promo code in Store → Bonus.'],
  ],
  'Sweepstake Cash': [
    ['How do I redeem SC Cash?', 'Go to Store → Redeem. Complete your profile and document verification first.'],
    ['How long do redemptions take?', 'Most redemptions are processed within 1–3 business days after verification.'],
  ],
  General: [
    ['Which states are eligible?', 'Eligibility depends on your location. Check the Terms for the current list.'],
    ['How do I contact support?', 'Send us a message here or create a ticket. We reply as fast as we can.'],
  ],
  Account: [
    ['How do I change my password?', 'Open Settings → Security and choose Change password.'],
    ['How do I verify my account?', 'Add your last name and zip code in Settings, then start document verification.'],
  ],
}
// icon index in the lobby icons sprite (same set the side menu uses)
const TOPIC_ICON = { 'Get Started': 19, 'Collect Sweeps': 17, 'Sweepstake Cash': 16, General: 4, Account: 21 }
const ALL =Object.entries(TOPICS).flatMap(([t, qs]) => qs.map(([q, a]) => ({ t, q, a })))

const Svg = ({ d, ...p }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}><path d={d} /></svg>
const I = {
  close: 'M6 6l12 12M18 6L6 18',
  back: 'M15 18l-6-6 6-6',
  next: 'M9 6l6 6-6 6',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
}

function Faq({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`cp-faq${open ? ' open' : ''}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(v => !v)}><span>{q}</span><Svg d={I.next} /></button>
      {open && <p>{a}</p>}
    </div>
  )
}

export default function ChatPanel({ open, onClose, name = 'Player' }) {
  const [view, setView] = useState('home') // home | message | search | topic | ticket
  const [topic, setTopic] = useState('')
  const [query, setQuery] = useState('')
  const [text, setText] = useState('')
  const [msgs, setMsgs] = useState([{ me: false, text: `Hi ${name}! How can we help you today?` }])
  const [ticket, setTicket] = useState({ subject: '', body: '', sent: false })
  const endRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const key = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev }
  }, [open, onClose])

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }) }, [msgs, view])

  const go = (v, t = '') => { setView(v); setTopic(t) }

  const send = (e) => {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    setText('')
    setMsgs(m => [...m, { me: true, text: t }])
    setTimeout(() => setMsgs(m => [...m, { me: false, text: 'Thanks for your message! A support agent will reply here shortly.' }]), 900)
  }

  const submitTicket = (e) => {
    e.preventDefault()
    if (!ticket.subject.trim() || !ticket.body.trim()) return
    setTicket(t => ({ ...t, sent: true }))
  }

  const results = query.trim() ? ALL.filter(f => (f.q + ' ' + f.a).toLowerCase().includes(query.trim().toLowerCase())) : ALL
  const title = { message: 'Messages', search: 'Help', topic, ticket: 'Create a ticket' }[view]

  return (
    <div className={`cp${open ? ' open' : ''}`} aria-hidden={!open}>
      <div className="cp-bd" onClick={onClose} />
      <aside className="cp-p" role="dialog" aria-modal="true" aria-label="Support" inert={!open}>
        <header className="cp-top">
          <button type="button" className="cp-ib" aria-label={view === 'home' ? 'Close support' : 'Back'} onClick={view === 'home' ? onClose : () => go('home')}><Svg d={I.back} /></button>
          {view === 'home' ? (
            <div className="cp-brand">
              <img className="cp-logo" src="/lobby/brand/logo-neon.webp" alt="Dinero Sweeps" width="44" height="44" />
              <span><b>Support</b><small><i className="cp-dot" />Online now</small></span>
            </div>
          ) : <b className="cp-ttl">{title}</b>}
          <button type="button" className="cp-ib cp-x" aria-label="Close support" onClick={onClose}><Svg d={I.close} /></button>
        </header>

        {view === 'home' && (
          <div className="cp-body">
            <div className="cp-hi">
              <div>
                <h2>Hello! <span className="cp-name">{name}</span> <span className="cp-wave" aria-hidden="true">👋</span></h2>
                <p>How can we help?</p>
              </div>
              <img className="cp-genie" src="/assets/mascot/genie-head.webp" alt="" width="96" height="96" />
            </div>
            <div className="cp-pad">
              <button type="button" className="cp-card gold" onClick={() => go('message')}>
                <span className="cp-ci"><Svg d={I.send} /></span>
                <span className="cp-ct"><b>Send us a message</b><small>We typically reply in under a minute</small></span>
                <Svg d={I.next} className="cp-arr" />
              </button>
              <button type="button" className="cp-card" onClick={() => go('search')}>
                <span className="cp-ci"><Svg d={I.search} /></span>
                <span className="cp-ct"><b>Search for help</b><small>Browse FAQs and guides</small></span>
                <Svg d={I.next} className="cp-arr" />
              </button>
              <p className="cp-sec">Help topics</p>
              <ul className="cp-topics">
                {Object.keys(TOPICS).map(t => (
                  <li key={t}>
                    <button type="button" onClick={() => go('topic', t)}>
                      <span className="cp-ti"><Sprite kind="i" i={TOPIC_ICON[t]} /></span>
                      <span className="cp-tl"><b>{t}</b><small>{TOPICS[t].length} articles</small></span>
                      <Svg d={I.next} className="cp-arr" />
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className="cp-ticket" onClick={() => go('ticket')}>Create a ticket</button>
            </div>
          </div>
        )}

        {view === 'message' && (
          <>
            <div className="cp-body cp-thread">
              {msgs.map((m, i) => (
                <div key={i} className={`cp-row${m.me ? ' me' : ''}`}>
                  {!m.me && <img className="cp-av" src="/assets/mascot/genie-head.webp" alt="" width="30" height="30" />}
                  <p className="cp-msg">{m.text}</p>
                </div>
              ))}
              <i ref={endRef} />
            </div>
            <form className="cp-send" onSubmit={send}>
              <input value={text} onChange={e => setText(e.target.value)} placeholder="Write a message…" aria-label="Message" />
              <button type="submit" className="cp-ib" aria-label="Send" disabled={!text.trim()}><Svg d={I.send} /></button>
            </form>
          </>
        )}

        {view === 'search' && (
          <div className="cp-body cp-pad">
            <label className="cp-search">
              <Svg d={I.search} />
              <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for help" aria-label="Search for help" />
            </label>
            {results.length ? results.map(f => <Faq key={f.q} q={f.q} a={f.a} />) : <p className="cp-empty">No results for “{query}”.</p>}
          </div>
        )}

        {view === 'topic' && (
          <div className="cp-body cp-pad">
            {TOPICS[topic]?.map(([q, a]) => <Faq key={q} q={q} a={a} />)}
          </div>
        )}

        {view === 'ticket' && (
          <div className="cp-body cp-pad">
            {ticket.sent ? (
              <div className="cp-done">
                <b>Ticket submitted</b>
                <p>We got your request and will reply by email soon.</p>
                <button type="button" className="cp-ticket" onClick={() => { setTicket({ subject: '', body: '', sent: false }); go('home') }}>Back to support</button>
              </div>
            ) : (
              <form className="cp-form" onSubmit={submitTicket}>
                <label>Subject<input value={ticket.subject} onChange={e => setTicket(t => ({ ...t, subject: e.target.value }))} placeholder="What do you need help with?" /></label>
                <label>Message<textarea rows="6" value={ticket.body} onChange={e => setTicket(t => ({ ...t, body: e.target.value }))} placeholder="Describe your issue" /></label>
                <button type="submit" className="cp-submit" disabled={!ticket.subject.trim() || !ticket.body.trim()}>Submit ticket</button>
              </form>
            )}
          </div>
        )}
      </aside>
    </div>
  )
}
