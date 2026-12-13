import { usd } from '@/lib/currency';

/** A price in US dollars, formatted with thousands separators. */
const Money = ({ usd: amount }: { usd: number }) => <>{usd(amount)}</>;

export default Money;
