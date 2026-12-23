import { useEffect, useState } from 'react';
// PRIVACY POLICY (hidden for now): uncomment to bring it back (needed again for the banner link)
// import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { OPEN_COOKIE_SETTINGS, analyticsEnabled, getConsent, initAnalytics, setConsent } from '@/lib/analytics';

// Accept and Reject are equally prominent, as UK guidance (ICO) expects.
const CookieBanner = () => {
  const [open, setOpen] = useState(() => analyticsEnabled() && getConsent() === null);

  useEffect(() => {
    initAnalytics();
    const reopen = () => analyticsEnabled() && setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  if (!open) return null;

  const choose = (consent: 'granted' | 'denied') => {
    setConsent(consent);
    setOpen(false);
  };

  const button =
    'flex-1 sm:flex-none rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2';

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-text"
      className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:left-1/2 sm:w-[min(640px,calc(100vw-2rem))] sm:-translate-x-1/2 rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" aria-hidden="true" />
        <div>
          <h2 id="cookie-banner-title" className="font-bold text-gray-900">Can we use analytics cookies?</h2>
          <p id="cookie-banner-text" className="mt-1 text-sm text-gray-600 leading-relaxed">
            They help us see which pages are useful so we can improve the site. We only set them if you accept.
            {/* PRIVACY POLICY (hidden for now): uncomment to bring it back */}
            {/* {' '}<Link to="/privacy" className="font-semibold text-[#b45309] underline underline-offset-2">Privacy policy</Link> */}
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-3 sm:justify-end">
        <button type="button" onClick={() => choose('denied')} className={`${button} border-2 border-gray-300 text-gray-800 hover:bg-gray-50`}>
          Reject
        </button>
        <button type="button" onClick={() => choose('granted')} className={`${button} border-2 border-[#b45309] bg-[#b45309] text-white hover:bg-[#92400e]`}>
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
