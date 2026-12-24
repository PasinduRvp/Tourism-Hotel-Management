import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { isNewYearCelebration } from './use-festive';

const BULBS = [
  { id: 'red', light: '#fee2e2', main: '#ef4444', dark: '#7f1d1d' },
  { id: 'gold', light: '#fef9c3', main: '#fbbf24', dark: '#92400e' },
  { id: 'green', light: '#dcfce7', main: '#22c55e', dark: '#14532d' },
  { id: 'blue', light: '#dbeafe', main: '#3b82f6', dark: '#1e3a8a' },
  { id: 'orange', light: '#ffedd5', main: '#f97316', dark: '#7c2d12' },
];
const TILT = [-7, 5, -3, 8, -5, 2, 6, -8];
const GLASS = 'M4 6C1 9.5 0.8 15 3.6 19.5C4.8 21.6 6 23.2 7 24.6C8 23.2 9.2 21.6 10.4 19.5C13.2 15 13 9.5 10 6Z';
const BULB_COUNT = 36; // phones show 13, tablets 22, desktops all 36

/**
 * A string of glass bulbs hanging under the header. Each bulb sits at the low
 * point of its own length of wire, so the string sags naturally at any width.
 */
export const StringLights = () => (
  <div className="pointer-events-none absolute inset-x-0 top-full -mt-1 flex h-12 overflow-hidden" aria-hidden="true">
    <svg width="0" height="0" className="absolute" focusable="false">
      <defs>
        <linearGradient id="cht-bulb-cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#06281b" />
          <stop offset="0.45" stopColor="#2f8f62" />
          <stop offset="1" stopColor="#06281b" />
        </linearGradient>
        {BULBS.map((c) => (
          <radialGradient key={c.id} id={`cht-bulb-${c.id}`} cx="0.42" cy="0.38" r="0.75">
            <stop offset="0" stopColor={c.light} />
            <stop offset="0.42" stopColor={c.main} />
            <stop offset="1" stopColor={c.dark} />
          </radialGradient>
        ))}
      </defs>
    </svg>
    {Array.from({ length: BULB_COUNT }, (_, i) => {
      const c = BULBS[i % BULBS.length];
      const timing = { animationDuration: `${1.9 + (i % 4) * 0.55}s`, animationDelay: `${-((i * 0.37) % 3).toFixed(2)}s` };
      return (
        <div key={i} className={`relative flex-1 ${i >= 22 ? 'hidden lg:block' : i >= 13 ? 'hidden sm:block' : ''}`}>
          {/* this bulb's length of wire */}
          <svg className="absolute inset-x-0 top-0 h-[10px] w-full" viewBox="0 0 10 10" preserveAspectRatio="none">
            <path d="M0 1Q5 6 10 1" stroke="#0b2e1e" strokeWidth="1.7" fill="none" vectorEffect="non-scaling-stroke" />
            <path d="M0 0.6Q5 5.6 10 0.6" stroke="#3f8f6b" strokeWidth="0.5" fill="none" opacity="0.7" vectorEffect="non-scaling-stroke" />
          </svg>
          <div
            className="absolute left-1/2 top-[3px] h-[26px] w-[14px]"
            style={{ transform: `translateX(-50%) rotate(${TILT[i % TILT.length]}deg)`, transformOrigin: 'top center' }}
          >
            {/* soft light thrown by the bulb */}
            <span
              className="festive-twinkle absolute -left-[13px] -top-[5px] block h-10 w-10 rounded-full"
              style={{ background: `radial-gradient(circle, ${c.main}b3 0%, ${c.main}40 38%, transparent 70%)`, ...timing }}
            />
            <svg viewBox="0 0 14 26" className="relative block h-full w-full">
              <path d={GLASS} fill={`url(#cht-bulb-${c.id})`} />
              <path d={GLASS} fill="none" stroke={c.dark} strokeWidth="0.5" opacity="0.55" />
              {/* lit core, then the shine on the glass */}
              <ellipse className="festive-twinkle" cx="7" cy="14" rx="2.8" ry="4.8" fill={c.light} fillOpacity="0.6" style={timing} />
              <ellipse cx="4.7" cy="11.5" rx="0.9" ry="2.7" fill="#ffffff" opacity="0.8" transform="rotate(-12 4.7 11.5)" />
              <circle cx="5.6" cy="17.2" r="0.5" fill="#ffffff" opacity="0.6" />
              {/* screw cap */}
              <rect x="4.1" y="0" width="5.8" height="6.4" rx="1.2" fill="url(#cht-bulb-cap)" />
              <path d="M4.3 2.2H9.7M4.3 4.3H9.7" stroke="#04170f" strokeWidth="0.5" opacity="0.7" />
            </svg>
          </div>
        </div>
      );
    })}
  </div>
);

/** A small Santa hat that sits on the elephant logo. */
export const SantaHat = () => (
  <svg viewBox="0 0 40 32" className="pointer-events-none absolute -left-2 -top-4 w-8 -rotate-[18deg] drop-shadow" aria-hidden="true">
    <defs>
      <linearGradient id="cht-hat-red" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f87171" />
        <stop offset="0.5" stopColor="#dc2626" />
        <stop offset="1" stopColor="#991b1b" />
      </linearGradient>
      <linearGradient id="cht-hat-fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#d5dee9" />
      </linearGradient>
    </defs>
    <path d="M30 3 Q36 6 35 14" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M5 24 Q12 4 30 3 Q27 11 34 20 Z" fill="url(#cht-hat-red)" />
    <path d="M13 22 Q17 10 28 5" stroke="#7f1d1d" strokeWidth="1.4" strokeLinecap="round" opacity="0.3" fill="none" />
    <circle cx="35" cy="16" r="4" fill="url(#cht-hat-fur)" />
    <rect x="2" y="21" width="30" height="8" rx="4" fill="url(#cht-hat-fur)" />
  </svg>
);

// The year people are now planning for: next year while it is still December.
const planningYear = (now = new Date()) => (now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear());

// Closing the greeting is kept in memory only: it stays closed while the
// visitor moves between pages, and shows again after a refresh or a new visit.
let stripClosed = false;

/** Slim season's-greetings strip at the very top. It comes back on every refresh. */
export const GreetingStrip = () => {
  const [open, setOpen] = useState(() => !stripClosed);
  if (!open) return null;

  const now = new Date();
  const newYear = isNewYearCelebration(now);
  const tripYear = planningYear(now);
  const close = () => {
    stripClosed = true;
    setOpen(false);
  };

  return (
    <div
      className={`relative bg-gradient-to-r text-white ${
        newYear ? 'from-[#0f172a] via-[#1e3a8a] to-[#92400e]' : 'from-[#991b1b] via-[#b91c1c] to-[#15803d]'
      }`}
    >
      <div className="container mx-auto flex items-center justify-center gap-2 px-10 py-1.5 text-center text-xs sm:text-sm">
        <span aria-hidden="true">{newYear ? '🎆' : '🎄'}</span>
        <span>
          {newYear ? `Happy New Year ${tripYear}` : 'Merry Christmas & Happy New Year'} from Ceylon Holiday Trip.{' '}
          <Link to="/packages" className="font-semibold underline underline-offset-2 hover:text-amber-200">
            Plan your {tripYear} trip
          </Link>
        </span>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close greeting"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
