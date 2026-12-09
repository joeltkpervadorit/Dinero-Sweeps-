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
  home: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',
  chat: 'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.9-.9L3 20l1.1-4.4A8 8 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z',
  clip: 'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7',
  smile: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01',
  mic: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
  up: 'M12 19V5M5 12l7-7 7 7',
}
const TABS = [['home', 'Home', I.home], ['help', 'Help', I.help], ['message', 'Messages', I.chat]]
const FIRST = Object.keys(TOPICS)[0]

function Faq({ q, a, first }) {
  const [open, setOpen] = useState(!!first)
  return (
    <div className={`cp-faq${open ? ' open' : ''}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(v => !v)}><span>{q}</span><Svg d={I.next} /></button>
      {open && <p>{a}</p>}
    </div>
  )
}

export default function ChatPanel({ open, onClose, name = 'Player' }) {
  const [view, setView] = useState('home') // home | help | message | ticket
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
  const title = { help: 'Help', ticket: 'Create a ticket' }[view]
  const tab = view === 'ticket' ? 'home' : view
  const cat = topic || FIRST
  const q = query.trim()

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
          ) : view === 'message' ? (
            <div className="cp-brand">
              <img className="cp-logo sm" src="/lobby/brand/logo-neon.webp" alt="" width="34" height="34" />
              <span><b>Dinero Sweeps</b><small><i className="cp-dot" />Support team</small></span>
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
              <button type="button" className="cp-card" onClick={() => go('help')}>
                <span className="cp-ci"><Svg d={I.search} /></span>
                <span className="cp-ct"><b>Search for help</b><small>Browse FAQs and guides</small></span>
                <Svg d={I.next} className="cp-arr" />
              </button>
              <p className="cp-sec">Help topics</p>
              <ul className="cp-topics">
                {Object.keys(TOPICS).map(t => (
                  <li key={t}>
                    <button type="button" onClick={() => { setQuery(''); go('help', t) }}>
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
              <div className="cp-box">
                <input value={text} onChange={e => setText(e.target.value)} placeholder="Message…" aria-label="Message" />
                <div className="cp-tools">
                  <button type="button" className="cp-tool" aria-label="Attach file" disabled><Svg d={I.clip} /></button>
                  <button type="button" className="cp-tool" aria-label="Add emoji" onClick={() => setText(t => t + '🙂')}><Svg d={I.smile} /></button>
                  <button type="button" className="cp-tool cp-gif" aria-label="Add GIF" disabled>GIF</button>
                  <button type="button" className="cp-tool" aria-label="Voice message" disabled><Svg d={I.mic} /></button>
                  <button type="submit" className="cp-go" aria-label="Send" disabled={!text.trim()}><Svg d={I.up} /></button>
                </div>
              </div>
            </form>
          </>
        )}

        {view === 'help' && (
          <div className="cp-body cp-pad">
            <div className="cp-chips" aria-label="Help topics">
              {Object.keys(TOPICS).map(t => (
                <button key={t} type="button" aria-pressed={!q && cat === t} className={!q && cat === t ? 'on' : ''} onClick={() => { setQuery(''); setTopic(t) }}>{t}</button>
              ))}
            </div>
            <label className="cp-search">
              <Svg d={I.search} />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search all help topics…" aria-label="Search all help topics" />
            </label>
            <p className="cp-sec">{q ? 'Search results' : cat}</p>
            <div className="cp-faqs">
              {q
                ? (results.length ? results.map(f => <Faq key={f.q} q={f.q} a={f.a} />) : <p className="cp-empty">No results for “{query}”.</p>)
                : TOPICS[cat].map(([fq, fa], i) => <Faq key={cat + fq} q={fq} a={fa} first={i === 0} />)}
            </div>
            <div className="cp-need">
              <b>Still need help?</b>
              <p>Our support team is available 24/7.<br />Email us at <a href="mailto:support@dinerosweeps.com">support@dinerosweeps.com</a> or open a support ticket.</p>
              <button type="button" className="cp-ticket" onClick={() => go('ticket')}><Svg d={I.chat} />Open a ticket</button>
            </div>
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

        <nav className="cp-nav" aria-label="Support sections">
          {TABS.map(([v, label, d]) => (
            <button key={v} type="button" className={tab === v ? 'on' : ''} aria-current={tab === v ? 'page' : undefined} onClick={() => go(v, v === 'help' ? topic : '')}>
              <Svg d={d} /><span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </div>
  )
}
