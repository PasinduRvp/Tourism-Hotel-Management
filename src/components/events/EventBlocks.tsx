import { useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Expand, Users, X } from 'lucide-react';
import { PARTNER, unitLabel, type EventOption, type EventPhoto } from '@/lib/events';

import { ChooseOptionContext } from './choose-option';
import Money from '../currency/Money';

/* ── Layout ─────────────────────────────────────────────────────────────── */

export const Section = ({
  eyebrow, title, intro, tone = 'white', id, children,
}: {
  eyebrow?: string; title: string; intro?: ReactNode; tone?: 'white' | 'sand'; id?: string; children: ReactNode;
}) => (
  <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${tone === 'sand' ? 'bg-[#faf6ef]' : 'bg-white'}`}>
    <div className="container mx-auto px-4 max-w-6xl">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b45309]">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-poppins text-gray-900 max-w-3xl">{title}</h2>
      {intro && <div className="mt-4 text-lg text-gray-700 leading-relaxed max-w-3xl">{intro}</div>}
      <div className="mt-10">{children}</div>
    </div>
  </section>
);

export const BulletList = ({ items }: { items: ReactNode[] }) => (
  <ul className="space-y-2.5">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3 text-gray-700">
        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b45309]" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

/* ── Key facts ──────────────────────────────────────────────────────────── */

export type Fact = { icon: LucideIcon; label: string; value: string };

export const KeyFacts = ({ facts }: { facts: Fact[] }) => (
  <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px overflow-hidden rounded-2xl bg-gray-200 shadow-xl">
    {facts.map(({ icon: Icon, label, value }) => (
      <div key={label} className="bg-white p-4 sm:p-5">
        <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
          <Icon className="w-4 h-4 text-[#b45309]" aria-hidden="true" />{label}
        </dt>
        <dd className="mt-1.5 font-semibold text-gray-900 leading-snug">{value}</dd>
      </div>
    ))}
  </dl>
);

/* ── Highlights ─────────────────────────────────────────────────────────── */

export type Highlight = { title: string; text: string; photo: EventPhoto };

// square: for landscape photos, which lose too much in the tall card
export const Highlights = ({ items, square = false }: { items: Highlight[]; square?: boolean }) => (
  <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-6">
    {items.map((h) => (
      <li key={h.title} className="group">
        <div className={`aspect-square ${square ? '' : 'sm:aspect-[4/5]'} overflow-hidden rounded-2xl bg-amber-100`}>
          <img
            src={h.photo.src} alt={h.photo.alt} style={{ objectPosition: h.photo.position }} loading="lazy" decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <h3 className="mt-3 sm:mt-4 text-base sm:text-lg font-bold text-gray-900 leading-snug">{h.title}</h3>
        <p className="mt-1 text-sm sm:text-base text-gray-600 leading-relaxed">{h.text}</p>
      </li>
    ))}
  </ul>
);

/* ── Gallery + lightbox ─────────────────────────────────────────────────── */

export const Lightbox = ({ photos, index, onClose, onMove }: {
  photos: EventPhoto[]; index: number; onClose: () => void; onMove: (delta: number) => void;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onMove]);

  const current = photos[index];
  return (
    <div
      role="dialog" aria-modal="true" aria-label="Photo viewer"
      className="fixed inset-0 z-[60] flex flex-col bg-black/95 text-white"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) onMove(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between p-4">
        <span className="text-sm text-white/80">{index + 1} / {photos.length}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo viewer"
          className="rounded-full p-2 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
          <X className="w-6 h-6" />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-4 min-h-0">
        <img src={current.src} alt={current.alt} className="max-h-full max-w-full object-contain rounded-lg" />
        {photos.length > 1 && (
          <>
            <button type="button" onClick={() => onMove(-1)} aria-label="Previous photo"
              className="absolute left-2 sm:left-6 rounded-full bg-white/10 p-3 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button type="button" onClick={() => onMove(1)} aria-label="Next photo"
              className="absolute right-2 sm:right-6 rounded-full bg-white/10 p-3 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>
      <p className="pb-6 text-center text-sm text-white/80 px-4">{current.alt}</p>
    </div>
  );
};

export const PhotoGallery = ({ photos }: { photos: EventPhoto[] }) => {
  const [open, setOpen] = useState<number | null>(null);
  const move = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );
  const close = useCallback(() => setOpen(null), []);
  const shown = photos.slice(0, 5);

  return (
    <>
      {/* Phones: swipeable row. Larger screens: one large photo with four beside it. */}
      <ul className="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:grid md:grid-cols-4 md:grid-rows-2 md:h-[480px] md:overflow-visible">
        {shown.map((p, i) => (
          <li
            key={p.src}
            className={`relative shrink-0 w-[80%] snap-start aspect-[4/3] md:w-auto md:aspect-auto ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
          >
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}
              className="group block h-full w-full overflow-hidden rounded-2xl bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2">
              <img src={p.src} alt="" style={{ objectPosition: p.position }} loading="lazy" decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              {i === shown.length - 1 && photos.length > 1 && (
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-gray-900 shadow">
                  <Expand className="w-4 h-4" /> View all {photos.length} photos
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox photos={photos} index={open} onClose={close} onMove={move} />}
    </>
  );
};

/* ── Timeline ───────────────────────────────────────────────────────────── */

export type TimelineItem = {
  label: string; title: string; text?: ReactNode; photo?: EventPhoto; children?: ReactNode;
};

export const Timeline = ({ items }: { items: TimelineItem[] }) => (
  <ol className="relative">
    {items.map((item, i) => (
      <li key={item.label + item.title} className="relative pl-10 sm:pl-14 pb-12 last:pb-0">
        {i < items.length - 1 && (
          <span className="absolute left-[11px] sm:left-[15px] top-7 bottom-0 w-px bg-amber-300" aria-hidden="true" />
        )}
        <span className="absolute left-0 top-1 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#b45309] ring-4 ring-amber-100" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white" />
        </span>
        <div className={`grid gap-6 ${item.photo ? 'md:grid-cols-[1fr_280px]' : ''}`}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#b45309]">{item.label}</p>
            <h3 className="mt-1 text-xl sm:text-2xl font-bold text-gray-900">{item.title}</h3>
            {item.text && <div className="mt-2 text-gray-700 leading-relaxed">{item.text}</div>}
            {item.children && <div className="mt-4">{item.children}</div>}
          </div>
          {item.photo && (
            <img src={item.photo.src} alt={item.photo.alt} style={{ objectPosition: item.photo.position }} loading="lazy" decoding="async"
              className="w-full h-48 md:h-full max-h-64 object-cover rounded-2xl" />
          )}
        </div>
      </li>
    ))}
  </ol>
);

/* ── Included / not included ────────────────────────────────────────────── */

export const IncludedList = ({ included, excluded }: { included: string[]; excluded: string[] }) => (
  <div className="grid gap-8 md:grid-cols-2">
    <div className="rounded-2xl bg-green-50 p-6">
      <h3 className="font-bold text-gray-900 mb-4">Included</h3>
      <ul className="space-y-3">
        {included.map((x) => (
          <li key={x} className="flex gap-3 text-gray-800">
            <Check className="w-5 h-5 shrink-0 text-green-700" aria-hidden="true" />{x}
          </li>
        ))}
      </ul>
    </div>
    <div className="rounded-2xl bg-gray-100 p-6">
      <h3 className="font-bold text-gray-900 mb-4">Not included</h3>
      <ul className="space-y-3">
        {excluded.map((x) => (
          <li key={x} className="flex gap-3 text-gray-700">
            <X className="w-5 h-5 shrink-0 text-gray-500" aria-hidden="true" />{x}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

/* ── FAQ ────────────────────────────────────────────────────────────────── */

export const Faq = ({ items }: { items: { q: string; a: ReactNode }[] }) => (
  <div className="divide-y divide-gray-200 border-y border-gray-200 max-w-3xl">
    {items.map((item) => (
      <details key={item.q} className="group py-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 text-lg [&::-webkit-details-marker]:hidden">
          {item.q}
          <ChevronDown className="w-5 h-5 shrink-0 text-[#b45309] transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="mt-3 text-gray-700 leading-relaxed">{item.a}</div>
      </details>
    ))}
  </div>
);

/* ── Option cards ───────────────────────────────────────────────────────── */

const LEVEL_STYLE: Record<NonNullable<EventOption['level']>, string> = {
  Beginner: 'bg-green-100 text-green-800',
  Intermediate: 'bg-amber-100 text-amber-900',
  Pro: 'bg-red-100 text-red-800',
};

export const LevelBadge = ({ level }: { level: NonNullable<EventOption['level']> }) => (
  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${LEVEL_STYLE[level]}`}>{level}</span>
);

export const OptionCards = ({ options, footnote }: { options: EventOption[]; footnote?: ReactNode }) => {
  const choose = useContext(ChooseOptionContext);
  const cols = options.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <>
      <ul className={`grid grid-cols-1 ${cols} gap-5`}>
        {options.map((o) => (
          <li key={o.id} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow">
            {o.photo && (
              <div className="aspect-[4/3] overflow-hidden bg-amber-100">
                <img src={o.photo.src} alt={o.photo.alt} style={{ objectPosition: o.photo.position }} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                {o.level && <LevelBadge level={o.level} />}
                {o.duration && <span className="inline-flex items-center gap-1"><Clock className="w-4 h-4" />{o.duration}</span>}
                {o.unit === 'vehicle' && <span className="inline-flex items-center gap-1"><Users className="w-4 h-4" />Up to {o.capacity}</span>}
              </div>
              <h3 className="mt-3 text-lg font-bold text-gray-900">{o.name}</h3>
              {o.detail && <p className="mt-1 text-sm text-gray-600 leading-relaxed">{o.detail}</p>}
              <div className="mt-auto pt-5 flex items-end justify-between gap-3">
                <p>
                  {o.price === null ? (
                    <span className="font-bold text-gray-900">Price on request</span>
                  ) : (
                    <>
                      {o.priceFrom && <span className="mr-1 text-sm text-gray-600">From</span>}
                      <span className="text-2xl font-extrabold text-gray-900"><Money usd={o.price ?? 0} /></span>
                      <span className="block text-xs text-gray-600">{unitLabel(o)}</span>
                    </>
                  )}
                </p>
                <button type="button" onClick={() => choose(o.id)}
                  className="shrink-0 rounded-xl bg-gradient-to-r from-[#b45309] to-[#dc2626] px-4 py-2.5 text-sm font-semibold text-white shadow hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2">
                  Choose
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {footnote && <p className="mt-5 text-sm text-gray-600">{footnote}</p>}
    </>
  );
};

/* ── Tabs ───────────────────────────────────────────────────────────────── */

export type Tab = { id: string; label: string; content: ReactNode };

export const Tabs = ({ tabs, label }: { tabs: Tab[]; label: string }) => {
  const [active, setActive] = useState(tabs[0].id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = tabs[(index + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    setActive(next.id);
    refs.current[next.id]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex gap-2 overflow-x-auto -mx-4 px-4 pb-2 sm:mx-0 sm:px-0">
        {tabs.map((t, i) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id} ref={(el) => { refs.current[t.id] = el; }}
              type="button" role="tab" id={`tab-${t.id}`} aria-selected={selected} aria-controls={`panel-${t.id}`}
              tabIndex={selected ? 0 : -1} onClick={() => setActive(t.id)} onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 ${
                selected ? 'bg-gray-900 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-400'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={t.id !== active} className="mt-8">
          {t.content}
        </div>
      ))}
    </div>
  );
};

/* ── Partner ────────────────────────────────────────────────────────────── */

export const PartnerCredit = ({ photo }: { photo: EventPhoto }) => (
  <div className="grid gap-8 md:grid-cols-[320px_1fr] items-center">
    <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="w-full aspect-[4/3] md:aspect-square object-cover rounded-2xl" />
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b45309]">{PARTNER.name} · {PARTNER.place}</p>
      <h3 className="mt-2 text-2xl font-bold text-gray-900">{PARTNER.lead}</h3>
      <p className="mt-3 text-gray-700 leading-relaxed text-lg">{PARTNER.bio}</p>
    </div>
  </div>
);
