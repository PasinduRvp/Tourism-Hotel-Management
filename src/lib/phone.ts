import { z } from './zod-setup';

// 7 to 15 digits, with any spaces, brackets, dots, dashes or + between them.
// Written so it also works as an HTML `pattern` attribute.
export const PHONE_PATTERN = '(?:[\\s+\\(\\)\\-.]*[0-9]){7,15}\\s*';
export const PHONE_HINT = 'Please enter a valid number with your country code, for example +44 7000 000000';

export const phoneSchema = z
  .string()
  .trim()
  .min(1, 'Please enter your phone or WhatsApp number')
  .max(30, 'Phone number is too long')
  .regex(new RegExp(`^${PHONE_PATTERN}$`), PHONE_HINT);
