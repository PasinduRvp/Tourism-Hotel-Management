import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { isNewYearGreeting } from './use-festive';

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
  const newYear = isNewYearGreeting(now);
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
