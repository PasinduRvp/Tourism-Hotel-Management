import { useEffect, useMemo, useState, type ComponentProps } from 'react';
import { trackEvent } from '@/lib/analytics';
import { Link } from 'react-router-dom';
import { ArrowLeft, BedDouble, CalendarDays, Car, Map as MapIcon, MapPin, Tag, Users } from 'lucide-react';
import Header from '../Header';
import Footer from '../Footer';
import DayItinerary from '../DayItinerary';
import BookingForm from '../BookingForm';
import GroupOfferChips from '../GroupOfferChips';
import Money from '../currency/Money';
import { useMoneyText } from '../currency/currency-context';
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog';
import {
  Faq, Highlights, IncludedList, KeyFacts, PhotoGallery, Section, type Highlight,
} from '../events/EventBlocks';
import { useStickyCta } from '@/hooks/use-sticky-cta';
import { HOTEL_TIERS, VEHICLE_TIERS, GROUP_DISCOUNT_SUMMARY } from '@/lib/pricing';
import type { EventPhoto } from '@/lib/events';

type Itinerary = ComponentProps<typeof DayItinerary>['days'];

type Props = {
  title: string;
  tagline: string;
  route: string;
  days: number;
  cities: number;
  hero: EventPhoto;
  highlights: Highlight[];
  itinerary: Itinerary;
  map: EventPhoto;
  packageName: string;
};

// Placeholder graphics reused across itinerary stops; they add nothing to a photo gallery
const GENERIC_PHOTOS = new Set(['/package images/images.jpg', '/package images/images (1).jpg']);

const lowestRate = (tiers: ReadonlyArray<{ rate: number }>) => Math.min(...tiers.map((t) => t.rate));

const PackageLayout = ({ title, tagline, route, days, cities, hero, highlights, itinerary, map, packageName }: Props) => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const openBooking = () => {
    setBookingOpen(true);
    trackEvent('book_now_click', { item_name: packageName });
  };
  const moneyText = useMoneyText();

  const vehicleFrom = lowestRate(VEHICLE_TIERS);
  const hotelFrom = lowestRate(HOTEL_TIERS);

  // Sticky bar shows once the hero button has scrolled away, and hides again at the closing call to action
  const { anchorRef, showSticky } = useStickyCta<HTMLButtonElement>();
  const [closingVisible, setClosingVisible] = useState(false);
  useEffect(() => {
    const el = document.getElementById('book');
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setClosingVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const barVisible = showSticky && !closingVisible;

  const gallery = useMemo(() => {
    const seen = new Set<string>();
    const photos: EventPhoto[] = [];
    // Lead with the strongest shots, then every other photo from the itinerary
    for (const p of [hero, ...highlights.map((h) => h.photo)]) {
      if (seen.has(p.src)) continue;
      seen.add(p.src);
      photos.push(p);
    }
    for (const day of itinerary) {
      for (const a of day.activities) {
        if (!a.image || seen.has(a.image) || GENERIC_PHOTOS.has(a.image)) continue;
        seen.add(a.image);
        photos.push({ src: a.image, alt: `${a.title}, ${a.location}` });
      }
    }
    return photos;
  }, [hero, highlights, itinerary]);

  const priceLine = (
    <>Vehicle from <Money usd={vehicleFrom} /> · Hotels from <Money usd={hotelFrom} /> a day</>
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="relative flex h-[88svh] min-h-[560px] max-h-[920px] items-end overflow-hidden">
          <img src={hero.src} alt={hero.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30" />
          <div className="relative container mx-auto max-w-6xl px-4 pb-28 sm:pb-32 text-white">
            <Link to="/packages" className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1.5 text-sm hover:bg-white/25 transition-colors">
              <ArrowLeft className="w-4 h-4" /> All packages
            </Link>
            <p className="mt-5 flex items-start gap-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-amber-200">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />{route}
            </p>
            <h1 className="mt-3 text-4xl sm:text-6xl lg:text-7xl font-bold font-poppins leading-[1.05] max-w-4xl">{title}</h1>
            <p className="mt-4 text-lg sm:text-2xl text-white/90 max-w-2xl leading-snug">{tagline}</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                ref={anchorRef} type="button" onClick={openBooking}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#b45309] to-[#dc2626] px-8 py-4 text-lg font-semibold shadow-xl hover:scale-[1.03] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Book Now
              </button>
              <p className="text-base sm:text-lg font-semibold">
                {priceLine}
                <span className="block text-sm font-normal text-white/80">Private tour · you choose the vehicle and hotels</span>
              </p>
            </div>
          </div>
        </section>

        {/* Key facts, overlapping the hero */}
        <div className="relative z-10 -mt-16 sm:-mt-20 container mx-auto max-w-6xl px-4">
          <KeyFacts
            facts={[
              { icon: CalendarDays, label: 'Duration', value: `${days} days` },
              { icon: MapPin, label: 'Places', value: `${cities} cities` },
              { icon: Users, label: 'Group size', value: 'Any group size' },
              { icon: Car, label: 'Transport', value: 'Private vehicle with driver-guide' },
              { icon: BedDouble, label: 'Hotels', value: 'Budget to luxury' },
              { icon: Tag, label: 'Price', value: `Vehicle from ${moneyText(vehicleFrom)}, hotels from ${moneyText(hotelFrom)} a day` },
            ]}
          />
        </div>

        <Section eyebrow="Highlights" title={`The best of ${days} days`} intro={<p>{tagline}. A private tour with your own driver-guide, at your pace.</p>}>
          <Highlights items={highlights} />
        </Section>

        {/* Prices */}
        <Section
          id="prices"
          eyebrow="Prices"
          title="Choose your vehicle and hotels"
          intro={<p>Your trip price is one vehicle plus one hotel type, per day. Pick both when you book and the form shows your total.</p>}
          tone="sand"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { title: 'Vehicle', note: 'Private vehicle with driver-guide', tiers: VEHICLE_TIERS.map((t) => ({ ...t, sub: `${t.seats} seats · ${t.description}` })) },
              { title: 'Hotels', note: 'Per day, for the whole trip', tiers: HOTEL_TIERS.map((t) => ({ ...t, sub: t.description })) },
            ].map((group) => (
              <div key={group.title} className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold text-gray-900">{group.title}</h3>
                  <p className="text-sm text-gray-600">{group.note}</p>
                </div>
                <ul className="mt-4 divide-y divide-gray-100">
                  {group.tiers.map((t) => (
                    <li key={t.id} className="flex items-center gap-3 py-3">
                      <span className="text-2xl" aria-hidden="true">{t.emoji}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-gray-900">{t.label}</span>
                        <span className="block text-sm text-gray-600">{t.sub}</span>
                      </span>
                      <span className="text-right">
                        <span className="block font-bold text-gray-900"><Money usd={t.rate} /><span className="text-sm font-normal text-gray-600"> /day</span></span>
                        <span className="block text-xs text-gray-600"><Money usd={t.rate * days} /> for {days} days</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-gray-900 px-5 pb-5 text-white sm:px-6">
            <GroupOfferChips />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button" onClick={openBooking}
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#b45309] to-[#dc2626] px-8 py-4 font-semibold text-white shadow-lg hover:shadow-xl transition-shadow"
            >
              Book Now
            </button>
            <p className="text-sm text-gray-600">Prices are indicative and confirmed with your quote.</p>
          </div>
        </Section>

        {/* Itinerary */}
        <Section eyebrow="Itinerary" title="Day by day" intro={<p>Every stop, meal and transfer of the {days}-day route. Tap a day to open it.</p>}>
          <button
            type="button" onClick={() => setMapOpen(true)}
            className="group mb-10 flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 text-left shadow-sm hover:shadow-md transition-shadow sm:w-auto sm:pr-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
          >
            <img src={map.src} alt="" loading="lazy" decoding="async" className="h-20 w-28 shrink-0 rounded-xl object-cover bg-amber-50" />
            <span>
              <span className="flex items-center gap-1.5 font-semibold text-gray-900"><MapIcon className="w-4 h-4 text-[#b45309]" />View the route map</span>
              <span className="block text-sm text-gray-600">{route}</span>
            </span>
          </button>
          <DayItinerary days={itinerary} packageColor="primary" />
        </Section>

        <Section eyebrow="Gallery" title="Along the way" tone="sand">
          <PhotoGallery photos={gallery} />
        </Section>

        <Section eyebrow="What's covered" title="Included in your tour">
          <IncludedList
            included={[
              `Private vehicle with your own driver-guide for all ${days} days`,
              'Hotels in the tier you choose: budget, mid-range or luxury',
              'Airport pick-up on arrival and transfer back on departure',
              'The sightseeing route in the day-by-day itinerary',
            ]}
            excluded={['International flights', 'Travel insurance', 'Personal expenses and tips']}
          />
          <p className="mt-5 text-sm text-gray-600">Meals and site entrance tickets: we confirm exactly what's covered in your quote.</p>
        </Section>

        <Section eyebrow="FAQ" title="Good to know" tone="sand">
          <Faq
            items={[
              { q: 'How is the price worked out?', a: 'One vehicle plus one hotel type, per day, for the length of the tour. Choose both in the booking form to see your total.' },
              { q: 'Are there group discounts?', a: `Yes, applied automatically in the booking form: ${GROUP_DISCOUNT_SUMMARY}.` },
              { q: 'Can the itinerary be changed?', a: 'Yes. It is a private tour, so stops and pace can be adjusted. Tell us what you would like in Special Requests when you book.' },
              { q: 'How many people can travel?', a: 'Any group size. The hatchback and sedan seat 4 and the SUV seats 7; tell us your group size and we will suggest the right vehicles.' },
              { q: 'When can I travel?', a: 'Choose your preferred start date in the booking form. We confirm availability with your quote.' },
              { q: 'What are the booking and cancellation terms?', a: 'We send the full booking and cancellation terms with your quote, before you pay anything.' },
            ]}
          />
        </Section>

        {/* Closing call to action */}
        <section id="book" className="bg-gray-900 py-16 sm:py-20 text-white">
          <div className="container mx-auto max-w-6xl px-4 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold font-poppins">Ready for {title}?</h2>
              <p className="mt-2 text-white/80">{priceLine}. We reply with your quote within 24 hours.</p>
            </div>
            <button
              type="button" onClick={openBooking}
              className="shrink-0 rounded-xl bg-gradient-to-r from-[#b45309] to-[#dc2626] px-8 py-4 text-lg font-semibold shadow-xl hover:scale-[1.03] transition-transform"
            >
              Book Now
            </button>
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
            <span className="block truncate text-sm text-gray-600 sm:max-w-[16rem]">{title} · {days} days</span>
            <span className="block text-sm sm:text-base font-bold text-gray-900"><Money usd={vehicleFrom} /> vehicle + <Money usd={hotelFrom} /> hotel a day</span>
          </p>
          <button
            type="button" onClick={openBooking} tabIndex={barVisible ? 0 : -1}
            className="shrink-0 rounded-xl sm:rounded-full bg-gradient-to-r from-[#b45309] to-[#dc2626] px-6 py-3 font-semibold text-white shadow"
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Route map preview */}
      <Dialog open={mapOpen} onOpenChange={setMapOpen}>
        <DialogContent className="max-w-3xl p-2 sm:p-2 bg-background/95 backdrop-blur-sm">
          <DialogTitle className="sr-only">{map.alt}</DialogTitle>
          <img src={map.src} alt={map.alt} className="w-full max-h-[80vh] object-contain rounded-lg" />
        </DialogContent>
      </Dialog>

      {/* Booking form */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="w-[calc(100vw-1rem)] sm:w-full max-w-2xl p-0 gap-0 max-h-[92vh] overflow-hidden rounded-lg">
          <DialogTitle className="sr-only">Book the {packageName} package</DialogTitle>
          <div className="max-h-[92vh] overflow-y-auto overscroll-contain">
            <BookingForm
              packageName={packageName}
              packagePrice={`From $${VEHICLE_TIERS[0].rate * days}`}
              packageDuration={`${days} Days`}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PackageLayout;
