// Vercel Function: checks a promo code on the server so the list of codes
// never ships to the browser.
//
// Codes live in the PROMO_CODES environment variable (Vercel → Settings →
// Environment Variables), formatted as CODE:PERCENT pairs separated by commas:
//   PROMO_CODES=NKS25:5,HES25:5,RVP25:5
// Do NOT prefix it with VITE_, or Vite would bundle it into the site.

const MAX_PERCENT = 50;
// Slows down anyone trying to guess codes by sending thousands of requests
const RESPONSE_DELAY_MS = 600;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const loadCodes = (): Map<string, number> => {
  const codes = new Map<string, number>();
  for (const pair of (process.env.PROMO_CODES ?? '').split(',')) {
    const [rawCode, rawPercent] = pair.split(':');
    const code = rawCode?.trim().toUpperCase();
    const percent = Number(rawPercent);
    if (code && Number.isFinite(percent) && percent > 0 && percent <= MAX_PERCENT) {
      codes.set(code, percent);
    }
  }
  return codes;
};

export async function POST(request: Request) {
  let code = '';
  try {
    const body = await request.json();
    code = typeof body?.code === 'string' ? body.code.trim().toUpperCase() : '';
  } catch {
    return json({ valid: false, error: 'Invalid request' }, 400);
  }

  if (!code || code.length > 40 || !/^[A-Z0-9-]+$/.test(code)) {
    return json({ valid: false }, 400);
  }

  await new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY_MS));

  const percent = loadCodes().get(code);
  return percent ? json({ valid: true, code, percent }) : json({ valid: false });
}

export function GET() {
  return json({ error: 'Method not allowed' }, 405);
}
