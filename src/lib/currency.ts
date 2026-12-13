// Every price on the site is in US dollars.
export const usd = (amount: number) => `$${amount.toLocaleString('en-US')}`;
