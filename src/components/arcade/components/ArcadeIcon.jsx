/* Stroke icons for the arcade page. Same drawing style as the landing IconSprite (`.ic`: 24px grid,
   round caps, currentColor). The landing sprite's arrow/play/user symbols are reused via <use>. */
const PATHS = {
  home: <><path d="M4 11l8-7 8 7" /><path d="M6 10v10h12V10" /><path d="M10 20v-5h4v5" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  flame: <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 01-10 0c0-2.2 1.2-3.6 2.4-4.6.3 1.6 1 2.6 2 3.1C11 9 11.2 6 12 3z" />,
  slot: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M9 5v14M15 5v14" /><path d="M5 12h2M11 12h2M17 12h2" /></>,
  fish: <><path d="M3 12c3-5 9-6 13-3l4-3v12l-4-3c-4 3-10 2-13-3z" /><circle cx="8" cy="11" r=".6" /></>,
  cards: <><rect x="3" y="6" width="11" height="15" rx="2" transform="rotate(-10 8.5 13.5)" /><path d="M13 4.5l5.5 1a2 2 0 011.6 2.3l-2 11.2" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  coin: <><ellipse cx="12" cy="7" rx="7" ry="3" /><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7" /><path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" /></>,
  chevL: <path d="M15 5l-7 7 7 7" />,
  chevR: <path d="M9 5l7 7-7 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  check: <path d="M5 12l4 4 10-10" />,
  joystick: <><rect x="3" y="14" width="18" height="7" rx="2.5" /><path d="M12 14V9.5" /><circle cx="12" cy="6.5" r="3" /><path d="M7 17.5h2.5" /></>,
  rips: <><path d="M6 3h12v6.5l-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z" /><path d="M6 14l2 1.5 2-1.5 2 1.5 2-1.5 2 1.5 2-1.5v7H6z" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 01-8 0z" /><path d="M8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4" /><path d="M12 13v4M8 21h8M9.5 17h5" /></>,
};

export default function ArcadeIcon({ name, className = 'ic' }) {
  if (name === 'arrow' || name === 'play' || name === 'user') {
    return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><use href={`#i-${name}`} /></svg>;
  }
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>;
}
