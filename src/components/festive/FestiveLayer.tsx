import { useLocation } from 'react-router-dom';
import Fireworks from './Fireworks';
import SantaSleigh from './SantaSleigh';
import { useFestive } from './use-festive';

// Fixed, evenly spread flake layout (a small seeded generator, so it is the
// same on every render and never jumps).
const FLAKES = (() => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: 36 }, (_, i) => ({
    left: (i * (100 / 36) + rand() * 2.5).toFixed(2),
    size: (10 + rand() * 12).toFixed(0),
    duration: (11 + rand() * 9).toFixed(1),
    delay: (-rand() * 20).toFixed(1),
    sway: (16 + rand() * 30).toFixed(0),
    spin: (60 + rand() * 120).toFixed(0),
    opacity: (0.6 + rand() * 0.35).toFixed(2),
  }));
})();

// One six-armed ice crystal, drawn twice: a soft icy-blue outline underneath
// (so it shows on white sections too) and a white crystal on top.
const Crystal = () => (
  <>
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <path key={a} transform={`rotate(${a})`} d="M0 0V-10M0-5.5L-3-8.5M0-5.5L3-8.5M0-2.5L-2-4.5M0-2.5L2-4.5" />
    ))}
  </>
);

const FlakeDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
    <defs>
      <symbol id="cht-ice-flake" viewBox="-12 -12 24 24">
        <g
          fill="none"
          stroke="rgba(14,116,144,0.45)"
          strokeWidth="3.4"
          strokeLinecap="round"
        >
          <Crystal />
        </g>
        <g
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <Crystal />
        </g>
        <circle r="1.6" fill="#ffffff" />
      </symbol>
    </defs>
  </svg>
);

const FestiveLayer = () => {
  const { active, newYear, motion, setMotion } = useFestive();
  const { pathname } = useLocation();
  if (!active) return null;

  // Package and event pages have a sticky booking bar along the bottom on
  // phones and tablets, so the button sits above it there.
  const hasStickyBar = pathname.startsWith('/packages/') || pathname.startsWith('/events/');
  // On New Year's Eve and New Year's Day, fireworks take the place of the snow.
  const labels = newYear ? ['Stop fireworks', 'Show fireworks'] : ['Stop snow', 'Let it snow'];
  const label = motion ? labels[0] : labels[1];
  const iconColour = newYear ? 'text-amber-500' : 'text-sky-600';

  return (
    <>
      {motion && (
        <div className="festive-layer pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
          {newYear ? (
            <Fireworks />
          ) : (
            <>
              <FlakeDefs />
              <div className="festive-snow">
                {FLAKES.map((f, i) => (
                  <span
                    key={i}
                    className="festive-flake"
                    style={{
                      left: `${f.left}%`,
                      width: `${f.size}px`,
                      height: `${f.size}px`,
                      opacity: Number(f.opacity),
                      animationDuration: `${f.duration}s, ${(Number(f.duration) / 3).toFixed(1)}s`,
                      animationDelay: `${f.delay}s, ${f.delay}s`,
                      ['--sway' as string]: `${f.sway}px`,
                      ['--spin' as string]: `${f.spin}deg`,
                    }}
                  >
                    <svg width="100%" height="100%">
                      <use href="#cht-ice-flake" />
                    </svg>
                  </span>
                ))}
              </div>
            </>
          )}

          {/* Santa roams the whole screen: the outer box moves across (and turns
              around off-screen), the middle box glides up and down on its own
              slower rhythm, so the path is a long wave, not a straight line. */}
          <div className="festive-santa">
            <div className="festive-santa-y">
              <div className="festive-santa-bob">
                <SantaSleigh />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* A small round icon button on every screen. The label is kept for screen
          readers and shows as a tooltip on hover. */}
      <button
        type="button"
        onClick={() => setMotion(!motion)}
        aria-pressed={!motion}
        title={label}
        className={`festive-toggle fixed left-4 sm:left-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/90 shadow-lg backdrop-blur hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] ${
          hasStickyBar ? 'bottom-24 lg:bottom-5' : 'bottom-4 sm:bottom-5'
        }`}
      >
        <span
          aria-hidden="true"
          className={`relative text-lg leading-none ${motion ? iconColour : 'text-gray-400'}`}
        >
          {newYear ? '✦' : '❄'}
          {!motion && <span className="absolute left-1/2 top-1/2 h-[2px] w-5 -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded bg-gray-500" />}
        </span>
        <span className="sr-only">{label}</span>
      </button>

      <style>{`
        .festive-flake {
          position: absolute;
          top: -24px;
          display: block;
          animation-name: festive-fall, festive-sway;
          animation-timing-function: linear, ease-in-out;
          animation-iteration-count: infinite, infinite;
          animation-direction: normal, alternate;
          will-change: transform, translate;
        }
        .festive-flake svg { display: block; overflow: visible; }
        @keyframes festive-fall {
          from { translate: 0 -3vh; }
          to { translate: 0 105vh; }
        }
        @keyframes festive-sway {
          from { transform: translateX(calc(var(--sway) * -0.5)) rotate(calc(var(--spin) * -0.5)); }
          to { transform: translateX(calc(var(--sway) * 0.5)) rotate(calc(var(--spin) * 0.5)); }
        }

        /* Across: left to right, turn round off-screen, right to left, rest. */
        .festive-santa {
          position: absolute;
          top: 0;
          left: 0;
          translate: -430px 0;
          animation: festive-fly-x 44s linear 2s infinite;
          will-change: translate;
        }
        @keyframes festive-fly-x {
          0% { translate: -430px 0; scale: 1 1; }
          40% { translate: calc(100vw + 40px) 0; scale: 1 1; }
          44% { translate: calc(100vw + 40px) 0; scale: 1 1; }
          44.2% { translate: calc(100vw + 40px) 0; scale: -1 1; }
          86% { translate: -430px 0; scale: -1 1; }
          100% { translate: -430px 0; scale: -1 1; }
        }
        /* Up and down: glides between near the top and lower down the screen. */
        .festive-santa-y {
          translate: 0 12vh;
          animation: festive-fly-y 7.3s ease-in-out infinite alternate;
          will-change: translate;
        }
        @keyframes festive-fly-y {
          0% { translate: 0 12vh; }
          35% { translate: 0 34vh; }
          70% { translate: 0 22vh; }
          100% { translate: 0 62vh; }
        }
        .festive-santa-bob { animation: festive-bob 1.4s ease-in-out infinite alternate; }
        @keyframes festive-bob {
          from { transform: translateY(-4px) rotate(-3deg); }
          to { transform: translateY(5px) rotate(2deg); }
        }

        /* Reindeer gallop: the body rocks while the legs gather and stretch. */
        .festive-deer { animation: festive-deer 0.56s ease-in-out infinite alternate; }
        .festive-legs-f { animation: festive-legs-f 0.56s ease-in-out infinite alternate; }
        .festive-legs-h { animation: festive-legs-h 0.56s ease-in-out infinite alternate; }
        @keyframes festive-deer {
          from { transform: translateY(-1.6px) rotate(-1.6deg); }
          to { transform: translateY(1.6px) rotate(1.6deg); }
        }
        @keyframes festive-legs-f {
          from { transform: rotate(-8deg); }
          to { transform: rotate(26deg); }
        }
        @keyframes festive-legs-h {
          from { transform: rotate(8deg); }
          to { transform: rotate(-26deg); }
        }
        .festive-spark { animation: festive-spark 0.9s ease-in-out infinite alternate; }
        @keyframes festive-spark {
          from { opacity: 0.1; }
          to { opacity: 1; }
        }

        /* Header bulbs: the glow breathes softly, the glass itself stays put. */
        .festive-twinkle { animation: festive-twinkle 2.4s ease-in-out infinite alternate; }
        @keyframes festive-twinkle {
          from { opacity: 1; }
          to { opacity: 0.25; }
        }
        [data-festive-motion="off"] .festive-twinkle { animation: none; }

        @media (max-width: 639px) {
          .festive-flake:nth-child(n + 17) { display: none; }
          .festive-santa-y { scale: 0.55; transform-origin: left top; }
        }
        @media (prefers-reduced-motion: reduce) {
          .festive-layer, .festive-toggle { display: none !important; }
          .festive-twinkle { animation: none; }
        }
        @media print {
          .festive-layer, .festive-toggle { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default FestiveLayer;
