// Google Analytics 4, loaded only after the visitor accepts analytics cookies
// (UK GDPR / PECR). Until then nothing from Google is downloaded or stored.
// Everything here is a no-op while VITE_GA_MEASUREMENT_ID is unset.

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? '';
const STORAGE_KEY = 'cht-analytics-consent';
export const OPEN_COOKIE_SETTINGS = 'cht:open-cookie-settings';

export type Consent = 'granted' | 'denied' | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const analyticsEnabled = () => /^G-[A-Z0-9]+$/.test(GA_ID);

export const getConsent = (): Consent => {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
};

let loaded = false;

const load = () => {
  if (loaded || !analyticsEnabled()) return;
  window.dataLayer = window.dataLayer || [];
  // gtag must push the `arguments` object itself, not an array copy
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  // Page views are sent by hand on each route change (see trackPageView)
  window.gtag('config', GA_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
  loaded = true;
};

const deleteGaCookies = () => {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
    if (!name.startsWith('_ga')) continue;
    for (const d of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
    }
  }
};

export const trackPageView = () => {
  if (!loaded || !window.gtag) return;
  window.gtag('event', 'page_view', {
    page_location: window.location.href,
    page_title: document.title,
  });
};

export const trackEvent = (name: string, params: Record<string, string | number> = {}) => {
  if (!loaded || !window.gtag) return;
  window.gtag('event', name, params);
};

export const setConsent = (consent: 'granted' | 'denied') => {
  try {
    localStorage.setItem(STORAGE_KEY, consent);
  } catch {
    // Storage blocked (private mode): the choice still applies to this visit
  }
  if (consent === 'granted') {
    const firstLoad = !loaded;
    load();
    if (firstLoad) trackPageView();
  } else {
    if (loaded) {
      // Stops further hits from the copy of GA already running on this page
      (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
    }
    deleteGaCookies();
  }
};

/** Call once on startup: resumes analytics for visitors who already accepted. */
export const initAnalytics = () => {
  if (getConsent() === 'granted') load();
};

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
