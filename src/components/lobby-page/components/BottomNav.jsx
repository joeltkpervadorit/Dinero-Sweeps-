'use client'

import { useCallback, useState } from 'react'
import { usePathname } from 'next/navigation'
import Sprite from './Sprite'
import SideMenu from './SideMenu'
import ChatPanel from './ChatPanel'
import DownloadAppModal from '@/components/site/DownloadAppModal.jsx'
import { BOTTOM_NAV } from '../data/home'

// CSS bottom bar. Side items use full-colour lobby icons (sprite) — the chat bubble is drawn inline.
// The center item keeps its lamp art: /lobby/ui/nav/arcade-p.webp (idle) and -g.webp (gold, active).
// Tapping an item highlights it and plays a pop burst. Labels / routes / icons come from data/home.js → BOTTOM_NAV.
const ChatIcon = () => (
  <svg className="bn-chat" viewBox="0 0 48 48" aria-hidden="true">
    <defs>
      <linearGradient id="bnChatB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c58bff" /><stop offset=".55" stopColor="#7b3cff" /><stop offset="1" stopColor="#4a1cb0" /></linearGradient>
      <linearGradient id="bnChatR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1b8" /><stop offset=".5" stopColor="#f6c552" /><stop offset="1" stopColor="#a86512" /></linearGradient>
    </defs>
    <path d="M24 6C13.5 6 5 13 5 21.6c0 4.9 2.8 9.3 7.2 12.1L10.5 42l8.7-5.1c1.5.3 3.1.4 4.8.4 10.5 0 19-7 19-15.7S34.5 6 24 6z" fill="url(#bnChatB)" stroke="url(#bnChatR)" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M13 15c2.5-3.2 6.5-5 11-5" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="16" cy="22" r="2.8" fill="#ffe08a" /><circle cx="24" cy="22" r="2.8" fill="#ffe08a" /><circle cx="32" cy="22" r="2.8" fill="#ffe08a" />
  </svg>
)

export default function BottomNav() {
  const path = usePathname()
  const routeIdx = BOTTOM_NAV.findIndex(([, href]) => href.split('?')[0] === path)
  const [picked, setPicked] = useState(null)
  const [pop, setPop] = useState(0)
  const [menu, setMenu] = useState(false)
  const closeMenu = useCallback(() => setMenu(false), [])
  const [chat, setChat] = useState(false)
  const closeChat = useCallback(() => setChat(false), [])
  const [dl, setDl] = useState(false)
  const closeDl = useCallback(() => setDl(false), [])
  const active = picked ?? (routeIdx < 0 ? 0 : routeIdx)

  return (
    <>
    <nav className="bnv" aria-label="Quick menu">
      {BOTTOM_NAV.map(([label, href, icon], i) => {
        const on = i === active
        return (
          <a
            key={label}
            href={href}
            className={`bn-i${i === 2 ? ' bn-c' : ''}${on ? ' on' : ''}`}
            aria-current={on ? 'page' : undefined}
            onPointerDown={() => { setPicked(i); setPop(p => p + 1) }}
            onClick={i === 0 ? (e) => { e.preventDefault(); setMenu(true) } : icon === 'chat' ? (e) => { e.preventDefault(); setChat(true) } : undefined}
          >
            <span className="bn-ic" key={on ? `on${pop}` : 'off'}>
              {i === 2 ? (
                <>
                  <img className="bn-p" src="/lobby/ui/nav/arcade-p.webp" alt="" width="160" height="160" />
                  <img className="bn-g" src="/lobby/ui/nav/arcade-g.webp" alt="" width="160" height="160" />
                </>
              ) : icon === 'chat' ? <ChatIcon /> : <Sprite kind="i" i={icon} />}
              {on && <i className="bn-burst" aria-hidden="true" />}
            </span>
            <b>{label}</b>
          </a>
        )
      })}
      {[0, 1, 2, 3, 4, 5].map(n => <i key={n} className={`bn-sp s${n}`} aria-hidden="true" />)}
    </nav>
    <SideMenu open={menu} onClose={closeMenu} onSupport={() => setChat(true)} onDownload={() => setDl(true)} />
    <DownloadAppModal open={dl} onClose={closeDl} />
    <ChatPanel open={chat} onClose={closeChat} />
    </>
  )
}
