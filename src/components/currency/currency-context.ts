import { usd } from '@/lib/currency';

/** Formats a USD price as plain text, for places that can't render <Money>. */
export const useMoneyText = () => usd;
