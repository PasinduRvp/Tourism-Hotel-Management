import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import Header from '../Header';
import Footer from '../Footer';
import EventEnquiryForm from './EventEnquiryForm';
import { KeyFacts, type Fact } from './EventBlocks';
import { ChooseOptionContext } from './choose-option';
import { useMoneyText } from '../currency/currency-context';
import { trackEvent } from '@/lib/analytics';
import { useStickyCta } from '@/hooks/use-sticky-cta';
import { lowestPrice, type EventPhoto, type EventSummary } from '@/lib/events';

type Props = {
  event: EventSummary;
  hero: EventPhoto;
  /** CSS object-position, to keep the subject in view on narrow screens. */
  heroPosition?: string;
  facts: Fact[];
  children: ReactNode;
};

const NEXT_STEPS = [
  'Send your preferred date and group size.',
  'We confirm availability and the final price within 24 hours.',
  'Reply to confirm and we arrange everything else.',
];

const EventLayout = ({ event, hero, heroPosition, facts, children }: Props) => {
  const from = lowestPrice(event);
  const moneyText = useMoneyText();
  const priceText = from === null ? 'Price on request' : `From ${moneyText(from)} per person`;

  // Pre-select an option in the form when a "Choose" button is pressed
  const [preselect, setPreselect] = useState<{ id: string; at: number } | null>(null);
  const choose = useCallback((id: string) => {
    setPreselect({ id, at: Date.now() });
    document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // The sticky bar appears once the hero button scrolls away and hides again at the form
  const { anchorRef, showSticky } = useStickyCta<HTMLAnchorElement>();
  const [formVisible, setFormVisible] = useState(false);
  useEffect(() => {
    const el = document.getElementById('enquire');
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const barVisible = showSticky && !formVisible;

  return (
    <ChooseOptionContext.Provider value={choose}>
      <div className="min-h-screen bg-white">
        <Header />
        <main id="main">
          {/* Hero */}
          <section className="relative flex h-[88svh] min-h-[560px] max-h-[920px] items-end overflow-hidden">
            <img src={hero.src} alt={hero.alt} style={{ objectPosition: heroPosition }} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30" />
            <div className="relative container mx-auto max-w-6xl px-4 pb-28 sm:pb-32 text-white">
              <Link to="/events" className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1.5 text-sm hover:bg-white/25 transition-colors">
                <ArrowLeft className="w-4 h-4" /> All events
              </Link>
              <p className="mt-5 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-amber-200">
                <MapPin className="w-4 h-4" aria-hidden="true" />{event.location}
              </p>
              <h1 className="mt-3 text-4xl sm:text-6xl lg:text-7xl font-bold font-poppins leading-[1.05] max-w-4xl">{event.title}</h1>
              <p className="mt-4 text-lg sm:text-2xl text-white/90 max-w-2xl leading-snug">{event.tagline}</p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <a ref={anchorRef} href="#enquire" onClick={() => trackEvent('book_now_click', { item_name: event.title })}
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#b45309] to-[#dc2626] px-8 py-4 text-lg font-semibold shadow-xl hover:scale-[1.03] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  Book Now
                </a>
                <p className="text-lg font-semibold">
                  {priceText}
                  <span className="block text-sm font-normal text-white/80">Dates on request · {event.season ?? 'available year-round'}</span>
                </p>
              </div>
            </div>
          </section>

          {/* Key facts, overlapping the hero */}
          <div className="relative z-10 -mt-16 sm:-mt-20 container mx-auto max-w-6xl px-4">
            <KeyFacts facts={facts} />
          </div>

          {children}

          {/* Enquiry */}
          <section id="enquire" className="scroll-mt-20 bg-[#faf6ef] py-16 sm:py-20 pb-28 sm:pb-20">
            <div className="container mx-auto max-w-6xl px-4 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b45309]">Book</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-poppins text-gray-900">Plan your {event.title}</h2>
                <ol className="mt-8 space-y-5">
                  {NEXT_STEPS.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">{i + 1}</span>
                      <span className="pt-1 text-gray-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-2xl bg-white p-5 sm:p-8 shadow-xl">
                <EventEnquiryForm event={event} preselect={preselect} />
              </div>
            </div>
          </section>
        </main>
        <Footer />

        {/* Sticky price bar: full width on phones, a floating pill on larger screens */}
        <div
          aria-hidden={!barVisible}
          className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 sm:inset-x-auto sm:left-1/2 sm:bottom-6 sm:-translate-x-1/2 ${
            barVisible ? 'translate-y-0' : 'translate-y-[150%] pointer-events-none'
          }`}
        >
          <div className="flex items-center justify-between gap-4 border-t border-gray-200 bg-white/95 backdrop-blur px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(0,0,0,0.1)] sm:rounded-full sm:border sm:py-2.5 sm:pl-6 sm:pr-2.5 sm:shadow-2xl">
            <p className="min-w-0 leading-tight">
              <span className="block truncate text-sm text-gray-600 sm:max-w-[16rem]">{event.title}</span>
              <span className="block font-bold text-gray-900">{priceText}</span>
            </p>
            <a href="#enquire" tabIndex={barVisible ? 0 : -1} onClick={() => trackEvent('book_now_click', { item_name: event.title })}
              className="shrink-0 rounded-xl sm:rounded-full bg-gradient-to-r from-[#b45309] to-[#dc2626] px-6 py-3 font-semibold text-white shadow">
              Book Now
            </a>
          </div>
        </div>
      </div>
    </ChooseOptionContext.Provider>
  );
};

export default EventLayout;
