import { useEffect, useRef } from 'react';

// The New Year logo firework: a rocket climbs to the top centre and bursts into
// about a thousand sparks that form the elephant from the logo, glow for a
// moment, then fall away. Drawn on a canvas because it needs so many sparks.

// The elephant, sampled from public/CHT_LOGO.png. Each letter is one spark and
// picks its colour from COLOURS (a = first); odd rows sit half a step right.
const COLOURS = [
  '#fac537', '#f2af39', '#fab214', '#f69d19', '#f8901d', '#ec7e20', '#de9348',
  '#f8a516', '#ed9619', '#62ab2b', '#48d1bc', '#1abeb8', '#da792e', '#d75f29',
  '#c42b41', '#db407e', '#387cca', '#2d43b4', '#9f2fb8', '#3d2db1', '#334155',
];
const ROWS = [
  '.........mm...........................hc',
  '.......mmgmpppss...............feeeedcccc',
  '......mg....ppsstt.pppps.feed.gieeeb.....bb',
  '....mgqqqq....sttpppsttpnnnddd.iig...nnnnmb',
  '....mqqqqqqr...ttpppttttmnnnfdc.i...nnnnnnnn',
  '...qqqqqqqrrr....pstttspefnnncc....nnnnnnnnng',
  '...qqqqqqqrrrr...ssttssseeemnnch...nnnnnnnnnnm',
  '..qqqqqqqrrttr..ssttssspeeefnnc...ffffnnnnnnnn',
  '..qqqqqqrtttttq..sttsssseeeefnfb..fffeeefnnnnnm',
  '.qqqqqrttttttqk.sttsssspeeeefff..efffeeeennnnmm',
  '.qqqqqrrrtttlkk..ttssssseeeeeffg.eeeeeeeeifnnmmg',
  'qqqqqrrrrtqkkkk.ttssssspeeeeeefg.eeedeeeiiinmmm',
  '.qqqqrrrrtkkkkk.sssssssseeeeeeee..eeehdeiiiimmmm',
  'qqqqrrrrrkkkkk.u.stssstseeeeee.u.dedhhhiiiiimmm',
  '.qqqrrrrrkkkkll.uttttttseeeeee.u..hehhhhiiiifmmg',
  '.qqqrrrrkkkkll....tttsspeeeeee...dcdhhhhiiiimm',
  '...qrrrrkkkkkll...tttssseeeeee....cchhhhhiiii',
  '....rrrkkkkklll..rrtssspeeeede...dcchhhhdiii',
  '......rqkkkkllll..rrsstteeeedde..dcchhhhhib',
  '.......kkkkklll..rrstoooffeeddb.dhcchhhhh',
  '.......kkkkkllll.rrtrooofffeedd..dccchhhh',
  '.......kkkkllll.rrqsooppdffeeeh.dccchhhh',
  '.........kkkllll.rqoopppeedfeee..hccchhb',
  '.........kkklll..apoppppeeede.b.hccchh',
  '...........kllll.cmoppppedded.ca.ccchb',
  '...........klll.aaipppppedhe.caa.cccb',
  '............kll.aaagppppeehh.caa..ccb',
  '............ll.aaa.oppppedhb.aaa.bc',
  '...............aaa..ppppeehh..aaa',
  '..............aaa...ppppedh...aaa',
  '..............aaa....pppeehd...aaa',
  '.............aaa....ppppehh....aaa',
  '.............aaa.....pppedhb....aaa',
  '............aaa.....ppppehh......aaa',
  '............aa.......pppehh.......aaa',
  '...........a.........pppdhd........aa',
  '.....................pppehh',
  '.....................pnndhb..a.a',
  '......................nnehh..aaa',
  '......................nmdhc..aaa',
  '.......................nehhccaaa',
  '.......................nehcccca',
  '........................gehccc',
  '..........................bb',
];
const COLUMNS = 48;
const ROW_STEP = 0.866; // row height as a share of the column step

type Spark = { x: number; y: number; colour: number; lag: number; drift: number; phase: number };

// x and y run from -0.5 to 0.5 of the elephant's width, measured from its middle
const SPARKS: Spark[] = (() => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return ROWS.flatMap((row, r) =>
    [...row].flatMap((letter, c) =>
      letter === '.'
        ? []
        : [{
            x: (c + (r % 2 ? 0.5 : 0) - (COLUMNS - 1) / 2) / COLUMNS,
            y: ((r - (ROWS.length - 1) / 2) * ROW_STEP) / COLUMNS,
            colour: letter.charCodeAt(0) - 97,
            lag: rand(),
            drift: rand() - 0.5,
            phase: rand() * Math.PI * 2,
          }],
    ),
  );
})();

// Timing in milliseconds
const FIRST_AFTER = 1000;
const EVERY = 30_000;
const RISE = 900;
const OPEN = 1100;
const HOLD = 2600;
const FALL = 1700;
const TOTAL = RISE + OPEN + HOLD + FALL;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (n: number) => 1 - (1 - n) ** 4;

// One soft glowing dot per colour, drawn once and stamped for every spark
const makeStamps = (size: number) =>
  COLOURS.map((colour) => {
    const stamp = document.createElement('canvas');
    stamp.width = stamp.height = Math.ceil(size);
    const g = stamp.getContext('2d');
    if (!g) return stamp;
    const mid = size / 2;
    const glow = g.createRadialGradient(mid, mid, 0, mid, mid, mid);
    glow.addColorStop(0, `${colour}ff`);
    glow.addColorStop(0.42, `${colour}ff`);
    glow.addColorStop(0.56, `${colour}4d`);
    glow.addColorStop(1, `${colour}00`);
    g.fillStyle = glow;
    g.fillRect(0, 0, size, size);
    return stamp;
  });

const LogoFirework = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext('2d');
    if (!canvas || !g || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let timer = 0;
    let width = 0; // the elephant's width in CSS pixels
    let box = { w: 0, h: 0 };
    let centreY = 0;
    let stamps: HTMLCanvasElement[] = [];
    let stampSize = 0;

    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // About a fifth of the screen on computers, half the width on phones, and
      // never too tall for a short or sideways screen.
      width = Math.min(vw < 640 ? vw * 0.52 : Math.min(380, Math.max(240, vw * 0.22)), vh * 0.45);
      const headerSpace = vw < 640 ? 130 : 105;
      centreY = headerSpace + width * 0.4;
      box = { w: Math.min(vw, width * 1.5), h: Math.min(vh, centreY + width * 0.95) };
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(box.w * ratio);
      canvas.height = Math.round(box.h * ratio);
      canvas.style.width = `${box.w}px`;
      canvas.style.height = `${box.h}px`;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      stampSize = (width / COLUMNS) * 1.75;
      stamps = makeStamps(stampSize * ratio);
    };

    const stampAt = (s: Spark, x: number, y: number, alpha: number, scale = 1) => {
      const size = stampSize * scale;
      g.globalAlpha = alpha;
      g.drawImage(stamps[s.colour], x - size / 2, y - size / 2, size, size);
    };

    const draw = (t: number) => {
      const cx = box.w / 2;
      g.globalAlpha = 1;
      g.clearRect(0, 0, box.w, box.h);

      if (t < RISE) {
        const y = box.h + (centreY - box.h) * (1 - (1 - t / RISE) ** 2);
        const trail = g.createLinearGradient(0, y, 0, y + 60);
        trail.addColorStop(0, '#fff7d6');
        trail.addColorStop(0.25, '#f59e0b');
        trail.addColorStop(1, 'rgba(245, 158, 11, 0)');
        g.fillStyle = trail;
        g.fillRect(cx - 1.5, y, 3, 60);
        return;
      }

      const open = t - RISE;
      const flash = clamp(open / 420);
      if (flash < 1) {
        const r = width * (0.08 + flash * 0.3);
        const light = g.createRadialGradient(cx, centreY, 0, cx, centreY, r);
        light.addColorStop(0, '#ffffff');
        light.addColorStop(0.3, '#fde68a');
        light.addColorStop(1, 'rgba(253, 230, 138, 0)');
        g.globalAlpha = 1 - flash;
        g.fillStyle = light;
        g.fillRect(cx - r, centreY - r, r * 2, r * 2);
      }

      const fall = clamp((open - OPEN - HOLD) / FALL);
      for (const s of SPARKS) {
        const reach = (at: number) => easeOut(clamp((at - s.lag * 160) / (OPEN - 160)));
        const p = reach(open);
        if (p === 0) continue;

        if (fall === 0) {
          // Short tails while the sparks are still flying out
          if (p < 0.985) {
            for (const [ago, alpha] of [[70, 0.16], [35, 0.32]]) {
              const q = reach(open - ago);
              if (q > 0) stampAt(s, cx + s.x * width * q, centreY + s.y * width * q, alpha, 0.8);
            }
          }
          const twinkle = 0.88 + 0.12 * Math.sin(open / 170 + s.phase);
          stampAt(s, cx + s.x * width * p, centreY + s.y * width * p, twinkle, 0.9 + 0.1 * twinkle);
        } else {
          // Falling embers: each spark lets go at its own moment
          const f = clamp((fall - s.lag * 0.35) / 0.65);
          const x = cx + s.x * width * (1 + f * 0.12) + s.drift * f * 26;
          const y = centreY + s.y * width + f * f * width * 0.34;
          if (f < 1) stampAt(s, x, y, (1 - f) ** 1.3, 1 - f * 0.45);
        }
      }
    };

    const launch = () => {
      const start = performance.now();
      timer = window.setTimeout(launch, EVERY);
      cancelAnimationFrame(frame);
      const tick = (now: number) => {
        const t = Math.max(0, now - start);
        if (t < TOTAL) {
          draw(t);
          frame = requestAnimationFrame(tick);
        } else {
          g.clearRect(0, 0, box.w, box.h);
        }
      };
      frame = requestAnimationFrame(tick);
    };

    measure();
    window.addEventListener('resize', measure);
    timer = window.setTimeout(launch, FIRST_AFTER);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className="absolute left-1/2 top-0 -translate-x-1/2" />;
};

export default LogoFirework;
