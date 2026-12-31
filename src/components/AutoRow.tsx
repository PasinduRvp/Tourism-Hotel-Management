import { useEffect, useRef, type ReactNode } from 'react';

const STEP_EVERY = 3500;

/**
 * A row of cards that moves by itself and loops without a visible jump. There
 * is no scrollbar. Larger screens get a slow continuous drift that waits while
 * someone points at it or uses the keyboard inside it. Phones move on one card
 * at a time, can still be swiped, and wait while touched. Visitors who ask for
 * reduced motion get a plain swipeable row.
 *
 * The cards are rendered twice for the loop. `render` is told which are copies,
 * so they can be kept out of the keyboard order.
 */
const AutoRow = ({ count, itemClass, label, fade, paused = false, render }: {
  count: number;
  itemClass: string;
  label: string;
  /** Tailwind `from-` colour of the section behind, for the soft edges */
  fade: string;
  paused?: boolean;
  render: (index: number, isCopy: boolean) => ReactNode;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const wide = window.matchMedia('(min-width: 640px)'); // the drift is plain CSS there
    let held = false;
    let resume = 0;
    const hold = () => { window.clearTimeout(resume); held = true; };
    const release = () => { held = false; };
    const releaseSoon = () => { window.clearTimeout(resume); resume = window.setTimeout(release, 2500); };
    const onPointerEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hold(); };
    const onPointerLeave = (e: PointerEvent) => { if (e.pointerType === 'mouse') release(); };
    const onFocusIn = (e: FocusEvent) => { if ((e.target as HTMLElement).matches(':focus-visible')) hold(); };

    const step = () => {
      const cards = track.current?.children;
      if (!cards || held || document.hidden) return;
      if (wide.matches) { if (row.scrollLeft) row.scrollLeft = 0; return; }
      const [first, second] = [cards[0], cards[1]] as HTMLElement[];
      const firstCopy = cards[count] as HTMLElement | undefined;
      if (!second || !firstCopy) return;
      const lap = firstCopy.offsetLeft - first.offsetLeft;
      // Past the last card the copies look identical, so going back one lap is invisible
      if (row.scrollLeft >= lap - 2) row.scrollTo({ left: row.scrollLeft - lap, behavior: 'instant' });
      row.scrollBy({ left: second.offsetLeft - first.offsetLeft, behavior: 'smooth' });
    };
    const timer = window.setInterval(step, STEP_EVERY);

    row.addEventListener('pointerenter', onPointerEnter);
    row.addEventListener('pointerleave', onPointerLeave);
    row.addEventListener('touchstart', hold, { passive: true });
    row.addEventListener('touchend', releaseSoon);
    row.addEventListener('touchcancel', releaseSoon);
    row.addEventListener('focusin', onFocusIn);
    row.addEventListener('focusout', release);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(resume);
      row.removeEventListener('pointerenter', onPointerEnter);
      row.removeEventListener('pointerleave', onPointerLeave);
      row.removeEventListener('touchstart', hold);
      row.removeEventListener('touchend', releaseSoon);
      row.removeEventListener('touchcancel', releaseSoon);
      row.removeEventListener('focusin', onFocusIn);
      row.removeEventListener('focusout', release);
    };
  }, [count, paused]);

  return (
    <div className="auto-row relative -mx-4 overflow-hidden sm:mx-0">
      <div className={`pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r to-transparent sm:block ${fade}`} />
      <div className={`pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l to-transparent sm:block ${fade}`} />
      <div
        ref={ref}
        className="auto-row-scroller snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 pb-3 pt-1 [scrollbar-width:none] sm:snap-none sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <ul
          ref={track}
          aria-label={label}
          className="auto-row-track flex w-max gap-4 sm:gap-6"
          style={{ animationDuration: `${count * 7.5}s`, animationPlayState: paused ? 'paused' : undefined }}
        >
          {Array.from({ length: count * 2 }, (_, i) => (
            <li key={i} aria-hidden={i >= count || undefined} className={`shrink-0 snap-start ${itemClass}`}>
              {render(i % count, i >= count)}
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        @keyframes auto-row-drift {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-50% - 12px)); } /* half the 24px gap */
        }
        @media (min-width: 640px) and (prefers-reduced-motion: no-preference) {
          .auto-row-scroller { overflow: hidden; }
          .auto-row-track { animation: auto-row-drift linear infinite; }
          .auto-row:hover .auto-row-track,
          .auto-row:has(:focus-visible) .auto-row-track { animation-play-state: paused; }
        }
        @media (prefers-reduced-motion: reduce) {
          .auto-row-track li[aria-hidden="true"] { display: none; }
        }
      `}</style>
    </div>
  );
};

export default AutoRow;
