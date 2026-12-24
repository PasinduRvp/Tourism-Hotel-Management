import type { ReactNode } from 'react';

// Santa's sleigh pulled by three galloping reindeer (Rudolph in front), facing
// right. A shaded illustration: gradients for fur, coat, sleigh and brass, legs
// that gallop, and a golden sparkle trail. The motion classes
// (festive-deer, festive-legs-f, festive-legs-h, festive-spark) are defined in
// FestiveLayer's styles.

/** Lets a CSS animation class turn its children around a pivot point. */
const Swing = ({
  at,
  className,
  delay,
  children,
}: {
  at: [number, number];
  className: string;
  delay: number;
  children: ReactNode;
}) => (
  <g transform={`translate(${at[0]} ${at[1]})`}>
    <g className={className} style={{ animationDelay: `${delay}s` }}>
      <g transform={`translate(${-at[0]} ${-at[1]})`}>{children}</g>
    </g>
  </g>
);

/** One leg: thigh, shank and hoof. Far-side legs are darker and slimmer. */
const Leg = ({ d, far = false }: { d: [string, string, string]; far?: boolean }) => (
  <g strokeLinecap="round" fill="none">
    <path d={d[0]} stroke={far ? '#4a2c12' : '#8b5a2b'} strokeWidth={far ? 5 : 6} />
    <path d={d[1]} stroke={far ? '#3f250f' : '#6f4520'} strokeWidth={far ? 2.8 : 3.2} />
    <path d={d[2]} stroke="#1c120a" strokeWidth={far ? 3.2 : 3.6} />
  </g>
);

const ANTLER =
  'M62 3C60-5 55-11 48-14M60.5-2.5C63-7 64-11 63.5-15M56.5-8.5C58-13 57.5-17 56-20M52-12C51-16 49-19 46-20.5M62.5 2C66-1 69-3.5 72-5';

const Reindeer = ({ x, y, delay, rudolph = false }: { x: number; y: number; delay: number; rudolph?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <Swing at={[30, 36]} className="festive-deer" delay={delay}>
      {/* far-side antler and legs, behind the body */}
      <path d={ANTLER} transform="translate(3.5 0.8)" stroke="#8f7148" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <Swing at={[47, 40]} className="festive-legs-f" delay={delay - 0.08}>
        <Leg far d={['M47 42L56 52', 'M56 52L63 58', 'M63 58L65 60.2']} />
      </Swing>
      <Swing at={[19, 39]} className="festive-legs-h" delay={delay - 0.08}>
        <Leg far d={['M19 42L13 53', 'M13 53L5 59', 'M5 59L2.4 60.6']} />
      </Swing>

      {/* tail */}
      <path d="M10 30C5 26.5 2.5 28.5 3.5 33C6 34.5 9 34 10.5 33Z" fill="#efe3cf" />

      {/* body */}
      <path
        d="M8.5 33C8.5 25.5 17 22.5 27 24C35 25 44 22 50 23C55.5 24 58.5 30 57.5 37C56.5 44 50.5 48.5 44 48.5C37 48.5 30 44 23 44.5C14 46.5 8.5 41 8.5 33Z"
        fill="url(#cht-ss-fur)"
      />
      <path d="M10 34C10 28 17 25.5 23 27C26 33 24 41 18 45C12 44 10 39 10 34Z" fill="#6b4120" opacity="0.3" />
      <path d="M11 39C17 44 27 42.5 34 44.5C40 46.5 47 47.5 53 44C49 48 46 48.5 44 48.5C37 48.5 30 44 23 44.5C17 45.5 13 43 11 39Z" fill="#3d2410" opacity="0.42" />
      <path d="M14 27.5C22 25 36 25.5 48 24.5" stroke="#d9b184" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" fill="none" />

      {/* near-side legs */}
      <Swing at={[50, 40]} className="festive-legs-f" delay={delay}>
        <Leg d={['M50 42L61 49', 'M61 49L72 45.5', 'M72 45.5L75 44.3']} />
      </Swing>
      <Swing at={[16, 38]} className="festive-legs-h" delay={delay}>
        <Leg d={['M16 40L7 49', 'M7 49L-3 51.5', 'M-3 51.5L-6.2 52']} />
      </Swing>

      {/* neck with a pale chest ruff */}
      <path d="M47 24C51 17 55 10 60 6L69 12C65 18 61 27 57 37C53 34 49 29 47 24Z" fill="url(#cht-ss-fur)" />
      <path d="M62.5 17C63 24 61 32 57.4 39C56 35.5 56.6 29 58.6 23.5Z" fill="#ead9bd" opacity="0.8" />

      {/* girth strap and bell collar */}
      <path d="M31 24.2C29.5 32 30 40 32 47" stroke="#b91c1c" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M31 24.2C29.5 32 30 40 32 47" stroke="#fca5a5" strokeWidth="0.7" opacity="0.6" fill="none" />
      <circle cx="30.8" cy="26" r="1.4" fill="url(#cht-ss-gold)" />
      <path d="M49 22.5C52.5 27 55.5 32.5 57.3 37.5" stroke="#b91c1c" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      {[
        [51.2, 25.6],
        [54.2, 30.2],
        [56.4, 34.8],
      ].map(([cx, cy]) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r="1.6" fill="url(#cht-ss-gold)" />
          <circle cx={cx - 0.5} cy={cy - 0.5} r="0.45" fill="#fff" opacity="0.85" />
        </g>
      ))}

      {/* ear, head, face */}
      <path d="M60 4.5C56 0 53-1 50.5 0.5C52 4 55 6.5 59.5 7Z" fill="#7a4a22" />
      <path
        d="M58 6C60 1.5 67 0.5 71 3.5C75 5.5 80 8.5 82 11C83 13.5 81 15.5 78 15.5C74 16 70 16.5 67 15C63 14.5 60 12 58 6Z"
        fill="url(#cht-ss-fur)"
      />
      <path d="M76 10C80 10.5 82.5 12.5 81 14.8C79 15.6 76 15.5 74.5 14.5Z" fill="#efe3cf" opacity="0.8" />
      <circle cx="69.5" cy="7.2" r="1.2" fill="#1a120b" />
      <circle cx="69.9" cy="6.8" r="0.38" fill="#fff" />
      {rudolph ? (
        <>
          <circle cx="81.4" cy="11.8" r="8" fill="url(#cht-ss-glow)" />
          <circle cx="81.4" cy="11.8" r="2.5" fill="#ef4444" />
          <circle cx="80.7" cy="11" r="0.7" fill="#fff" opacity="0.8" />
        </>
      ) : (
        <ellipse cx="81.3" cy="11.8" rx="1.9" ry="1.6" fill="#2a1a10" />
      )}

      {/* near-side antler */}
      <path d={ANTLER} stroke="#dcc095" strokeWidth="2.1" strokeLinecap="round" fill="none" />
    </Swing>
  </g>
);

const STAR = 'M0-4L1-1L4 0L1 1L0 4L-1 1L-4 0L-1-1Z';
const SPARKS: [number, number, number][] = [
  [-6, 99, 0.55],
  [-15, 91, 1],
  [-23, 109, 0.6],
  [-31, 100, 0.8],
  [-45, 88, 0.7],
  [-52, 106, 0.5],
  [-60, 97, 0.6],
];

const SLEIGH_BODY =
  'M10 44C6 44 5 50 9 52C10 70 16 90 38 90L96 90C110 90 116 78 117 66C118 58 121 53 126 51C131 49 130 42 124 42C113 42 106 50 105 60C104 66 100 70 92 70L50 70C38 70 30 62 27 50C25 43 18 40 10 44Z';

const SantaSleigh = () => (
  <svg viewBox="-70 -8 490 126" width="392" height="101" aria-hidden="true">
    <defs>
      <linearGradient id="cht-ss-fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#b98450" />
        <stop offset="0.55" stopColor="#8b5a2b" />
        <stop offset="1" stopColor="#5a3616" />
      </linearGradient>
      <linearGradient id="cht-ss-coat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f05252" />
        <stop offset="0.5" stopColor="#c81e1e" />
        <stop offset="1" stopColor="#7f1d1d" />
      </linearGradient>
      <linearGradient id="cht-ss-sleigh" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e02424" />
        <stop offset="0.55" stopColor="#9b1c1c" />
        <stop offset="1" stopColor="#5f1111" />
      </linearGradient>
      <linearGradient id="cht-ss-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fef3c7" />
        <stop offset="0.45" stopColor="#f59e0b" />
        <stop offset="1" stopColor="#b45309" />
      </linearGradient>
      <linearGradient id="cht-ss-sack" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c39a6b" />
        <stop offset="0.6" stopColor="#9a6f44" />
        <stop offset="1" stopColor="#6b4a2b" />
      </linearGradient>
      <linearGradient id="cht-ss-beard" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#d5dee9" />
      </linearGradient>
      <radialGradient id="cht-ss-skin" cx="0.6" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#f9dcc4" />
        <stop offset="1" stopColor="#e0a57f" />
      </radialGradient>
      <radialGradient id="cht-ss-glow">
        <stop offset="0" stopColor="#fecaca" stopOpacity="0.95" />
        <stop offset="0.35" stopColor="#ef4444" stopOpacity="0.6" />
        <stop offset="1" stopColor="#ef4444" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="cht-ss-trail" gradientUnits="userSpaceOnUse" x1="-68" y1="0" x2="4" y2="0">
        <stop offset="0" stopColor="#fde68a" stopOpacity="0" />
        <stop offset="1" stopColor="#fde68a" stopOpacity="0.75" />
      </linearGradient>
    </defs>

    {/* golden dust trail behind the runners */}
    <g fill="none" stroke="url(#cht-ss-trail)" strokeLinecap="round">
      <path d="M-68 100C-45 96-20 103 2 105" strokeWidth="2.6" />
      <path d="M-58 109C-40 106-20 110 0 108" strokeWidth="1.5" />
    </g>
    {SPARKS.map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d={STAR} fill="#fde68a" className="festive-spark" style={{ animationDelay: `${-i * 0.27}s` }} />
      </g>
    ))}

    {/* reins and harness traces, running behind the team */}
    <path d="M107 49C145 57 190 60 226 56C255 53 285 52 310 50C340 48 368 46 394 44" stroke="#3b2416" strokeWidth="1.1" fill="none" />
    <path d="M117 72C140 80 165 82 187 80C215 78 245 76 271 74C300 72 330 70 355 68" stroke="#5b3a1d" strokeWidth="1.5" fill="none" />

    <Reindeer x={156} y={44} delay={-0.37} />
    <Reindeer x={240} y={38} delay={-0.19} />
    <Reindeer x={324} y={32} delay={0} rudolph />

    {/* gift sack */}
    <path d="M16 60C6 44 12 24 28 19C30 15 38 14 41 18C54 22 60 38 54 60Z" fill="url(#cht-ss-sack)" />
    <path d="M40 22C52 28 56 42 52 60L44 60C50 44 48 30 40 22Z" fill="#000" opacity="0.16" />
    <path d="M28 19C26 13 30 10 34 13C36 9 41 10 41 14C44 13 44 17 41.5 18.5C37 21 32 21.5 28 19Z" fill="#c9a577" />
    <path d="M27 20C32 22.6 38 22 42 19" stroke="#f1e3c4" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    <rect x="19" y="36" width="9" height="8" rx="1" fill="#8a6540" stroke="#5b3a1d" strokeWidth="0.6" strokeDasharray="1.2 1" transform="rotate(-8 23 40)" />

    {/* Santa: coat, belt, beard, face, hat */}
    <path d="M56 72C54 56 60 44 72 43C84 42 92 52 92 72Z" fill="url(#cht-ss-coat)" />
    <path d="M84 46C88 54 89 63 88 72" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" fill="none" />
    <path d="M84 46C88 54 89 63 88 72" stroke="#ffffff" strokeWidth="4.6" strokeLinecap="round" fill="none" />
    <path d="M55.5 61.5C67 65 80 65 91.8 61.5L92 67C80 70.5 67 70.5 55.6 67Z" fill="#111827" />
    <rect x="81" y="61.8" width="7" height="7" rx="1.2" fill="#111827" stroke="url(#cht-ss-gold)" strokeWidth="1.7" />

    <circle cx="79" cy="30" r="9.5" fill="url(#cht-ss-skin)" />
    <path d="M69.5 29C67 41 72 54 81 55C90 54 93.5 42 90 30C87 35 74 35.5 69.5 29Z" fill="url(#cht-ss-beard)" stroke="#cbd5e1" strokeWidth="0.5" />
    <g stroke="#c3cedb" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.9">
      <path d="M75 40C76 45 78 49 80 52" />
      <path d="M82 41C82.5 46 82 50 81 53" />
      <path d="M87 39C87.5 43 86.5 47 85 50" />
    </g>
    <circle cx="82.3" cy="31" r="2.4" fill="#f87171" opacity="0.42" />
    <path d="M80 34C83 31.5 88 32 90.5 35.5C87 37 82.5 37 80 35Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.4" />
    <ellipse cx="87.3" cy="31" rx="2.3" ry="2" fill="#e59a7c" />
    <ellipse cx="84.5" cy="26.6" rx="1" ry="1.2" fill="#1f2937" />
    <path d="M82.5 23.6C84 22.4 86.5 22.6 87.6 23.8" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" fill="none" />

    <path d="M74 10.5C68 4 58 3.5 51 9C57 9.5 63 13 69 19Z" fill="#a51b1b" />
    <path d="M69.5 24C69 12 78 5 86 10C90 12.5 91.5 18 91 22C85 18 76 19 69.5 24Z" fill="url(#cht-ss-coat)" />
    <circle cx="50" cy="10" r="4.1" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.5" />
    <path d="M67 25.5C71 19 85 17 91.5 21C93.5 22.5 93 26 90.5 26.3C84 23.5 75 24.5 70 29C67.5 29 66 27.5 67 25.5Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.5" />

    {/* sleigh body with brass trim and scrollwork */}
    <path d={SLEIGH_BODY} fill="url(#cht-ss-sleigh)" />
    <path d="M14 56C16 74 24 84 40 84L94 84C104 84 110 76 111 66" stroke="#fca5a5" strokeWidth="1.1" opacity="0.35" fill="none" />
    <path d={SLEIGH_BODY} fill="none" stroke="url(#cht-ss-gold)" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M42 81C47 73 57 73 59 79C60 83 55 84 54 81M59 79C65 73 77 73 86 80" stroke="url(#cht-ss-gold)" strokeWidth="1.6" strokeLinecap="round" fill="none" />

    {/* runners */}
    <g stroke="url(#cht-ss-gold)" strokeLinecap="round" fill="none">
      <path d="M36 90C36 98 30 100 30 106M92 90C92 98 98 100 98 106" strokeWidth="3" />
      <path d="M-2 99C-6 100-5 106 0 106L100 106C116 106 126 98 129 86C130 80 136 78 138 83C139 86 136 88 134 86.5" strokeWidth="3.6" />
    </g>
    <path d="M2 107.6L100 107.6C112 107.6 121 103 126 96" stroke="#7c3a06" strokeWidth="0.9" opacity="0.6" fill="none" />

    {/* near arm holding the reins */}
    <path d="M72 50C82 49 92 49 100 50" stroke="#c81e1e" strokeWidth="9.5" strokeLinecap="round" fill="none" />
    <path d="M73 47C82 46 91 46 99 47" stroke="#f98080" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" fill="none" />
    <path d="M73 53.6C82 53 91 53 99 54" stroke="#7f1d1d" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" fill="none" />
    <ellipse cx="101.5" cy="50" rx="3.1" ry="5.6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.5" />
    <circle cx="106.6" cy="49.6" r="4.1" fill="#1f2937" />
  </svg>
);

export default SantaSleigh;
