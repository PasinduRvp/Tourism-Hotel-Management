import { z } from 'zod';

// Zod otherwise probes `new Function` to speed up validation, which the
// Content Security Policy (no 'unsafe-eval') reports and would block.
// Imported by every form before it defines its schema.
z.config({ jitless: true });

export { z };
