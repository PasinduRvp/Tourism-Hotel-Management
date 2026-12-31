import LogoFirework from './LogoFirework';

// New Year fireworks: a rocket trail rises, flashes, and bursts into streaks
// that spread, droop and fade. Pure CSS (transform and opacity only), shown
// inside FestiveLayer's click-through layer from 26 December to 2 January.

// [bright core, main colour]: mostly gold, with one soft rose for variety
const PALETTE: [string, string][] = [
  ['#fde68a', '#f59e0b'],
  ['#fff7d6', '#fbbf24'],
  ['#fecdd3', '#fb7185'],
  ['#fde68a', '#f97316'],
];

// Fixed layout from a small seeded generator, so it is the same on every
// render. Slots are ordered so bursts that fire close in time are far apart, and keep
// to the sides because the logo firework fills the top centre.
const BURSTS = (() => {
  let seed = 23;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return [12, 86, 24, 76, 7, 93].map((slot, i) => ({
    left: (slot + rand() * 6 - 3).toFixed(1),
    top: (14 + rand() * 26).toFixed(1),
    radius: Math.round(78 + rand() * 44),
    duration: (5.4 + rand() * 2.2).toFixed(2),
    delay: (-(i * 1.15 + rand() * 0.6)).toFixed(2),
    colours: PALETTE[i % PALETTE.length],
    // an outer ring and a shorter inner ring, each streak slightly irregular
    rays: Array.from({ length: 20 }, (_, r) => ({
      angle: (r * 18 + rand() * 8 - 4).toFixed(1),
      reach: ((r % 2 ? 0.56 : 1) * (0.88 + rand() * 0.22)).toFixed(2),
    })),
  }));
})();

const Fireworks = () => (
  <>
    <LogoFirework />
    <div className="festive-fireworks">
      {BURSTS.map((b, i) => (
        <div
          key={i}
          className="festive-fw"
          style={{
            left: `${b.left}%`,
            top: `${b.top}vh`,
            ['--d' as string]: `${b.duration}s`,
            ['--delay' as string]: `${b.delay}s`,
            ['--c1' as string]: b.colours[0],
            ['--c2' as string]: b.colours[1],
          }}
        >
          <span className="festive-fw-rocket" />
          <div className="festive-fw-burst">
            <span className="festive-fw-flash" />
            {b.rays.map((ray, r) => (
              <span
                key={r}
                className="festive-fw-ray"
                style={{ transform: `rotate(${ray.angle}deg)`, ['--r' as string]: `${Math.round(b.radius * Number(ray.reach))}px` }}
              >
                <span className="festive-fw-dot" />
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>

    <style>{`
      .festive-fw { position: absolute; width: 0; height: 0; }
      .festive-fw-rocket {
        position: absolute;
        left: -1px;
        top: 0;
        width: 2px;
        height: 46px;
        border-radius: 2px;
        background: linear-gradient(to bottom, #fff, var(--c2) 30%, transparent);
        opacity: 0;
        animation: festive-fw-rocket var(--d) linear var(--delay) infinite;
      }
      .festive-fw-burst {
        position: absolute;
        left: 0;
        top: 0;
        animation: festive-fw-droop var(--d) ease-in var(--delay) infinite;
      }
      .festive-fw-flash {
        position: absolute;
        left: -32px;
        top: -32px;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: radial-gradient(circle, #fff 0%, var(--c1) 30%, transparent 70%);
        opacity: 0;
        animation: festive-fw-flash var(--d) ease-out var(--delay) infinite;
      }
      .festive-fw-ray { position: absolute; left: 0; top: 0; width: 0; height: 0; }
      .festive-fw-dot {
        position: absolute;
        left: -1.5px;
        top: -7px;
        width: 3px;
        height: 14px;
        border-radius: 3px;
        background: linear-gradient(to top, transparent, var(--c2) 40%, var(--c2) 85%, var(--c1));
        opacity: 0;
        animation: festive-fw-dot var(--d) linear var(--delay) infinite;
      }
      /* the glowing head of each streak: a white-hot core ringed with colour,
         so it also shows on white sections of the page */
      .festive-fw-dot::after {
        content: '';
        position: absolute;
        left: -1.5px;
        top: -1.5px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: radial-gradient(circle, #fff 0%, #fff 25%, var(--c2) 75%);
        box-shadow: 0 0 8px 2px var(--c2);
      }

      @keyframes festive-fw-rocket {
        0% { transform: translateY(38vh); opacity: 0; animation-timing-function: cubic-bezier(0.2, 0.6, 0.4, 1); }
        2% { opacity: 0.95; }
        15% { opacity: 0.95; }
        18% { transform: translateY(0); opacity: 0; }
        100% { transform: translateY(0); opacity: 0; }
      }
      @keyframes festive-fw-flash {
        0%, 17.5% { transform: scale(0.2); opacity: 0; }
        20% { transform: scale(1); opacity: 0.95; }
        34% { transform: scale(1.7); opacity: 0; }
        100% { transform: scale(1.7); opacity: 0; }
      }
      @keyframes festive-fw-dot {
        0%, 18% { transform: translateY(0) scaleY(0.2); opacity: 0; animation-timing-function: cubic-bezier(0.1, 0.75, 0.3, 1); }
        19% { opacity: 1; }
        44% { transform: translateY(calc(var(--r) * -0.92)) scaleY(1); opacity: 1; animation-timing-function: linear; }
        68% { transform: translateY(calc(var(--r) * -1)) scaleY(0.35); opacity: 0; }
        100% { transform: translateY(calc(var(--r) * -1)) scaleY(0.35); opacity: 0; }
      }
      /* the whole burst sinks a little as it fades, like falling embers */
      @keyframes festive-fw-droop {
        0%, 30% { transform: translateY(0); }
        70%, 100% { transform: translateY(22px); }
      }

      @media (max-width: 639px) {
        .festive-fw:nth-child(n + 4) { display: none; }
        /* below the logo, which takes most of the width on phones */
        .festive-fw { scale: 0.72; translate: 0 40vh; }
      }
    `}</style>
  </>
);

export default Fireworks;
