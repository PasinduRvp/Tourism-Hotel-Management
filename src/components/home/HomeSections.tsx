import { Link } from 'react-router-dom';
import { ArrowRight, Car, Clock, MapPin, Route, Star, Users, Globe2 } from 'lucide-react';
import { Faq, Section } from '@/components/events/EventBlocks';
import Money from '@/components/currency/Money';
import HomeCard, { SeeAllLink } from './HomeCard';
import { EVENTS, lowestPrice } from '@/lib/events';
import { GROUP_DISCOUNTS } from '@/lib/pricing';

/* ── Why travel with us ─────────────────────────────────────────────────── */

const maxGroupDiscount = Math.max(...GROUP_DISCOUNTS.map((g) => g.percent));

const REASONS = [
  { icon: Car, title: 'Private driver-guide', text: 'Your own vehicle and a local driver-guide for the whole journey, from airport to airport.' },
  { icon: Route, title: 'Tailor-made itineraries', text: 'Every package can be adjusted, or we plan a trip from scratch around your interests.' },
  { icon: Globe2, title: 'UK and Sri Lanka team', text: 'Plan with our team in the United Kingdom, travel with our team in Sri Lanka.' },
  { icon: Users, title: 'Travel together, save more', text: `Couples, families and groups save up to ${maxGroupDiscount}% automatically when they book.` },
];

export const WhyTravelWithUs = () => (
  <Section eyebrow="Why travel with us" title="A private trip, planned by people who know the island" tone="sand">
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
      {REASONS.map(({ icon: Icon, title, text }) => (
        <li key={title}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#b45309] shadow-sm ring-1 ring-amber-200">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-bold text-gray-900">{title}</h3>
          <p className="mt-1 text-gray-600 leading-relaxed">{text}</p>
        </li>
      ))}
    </ul>
  </Section>
);

/* ── Events teaser ──────────────────────────────────────────────────────── */

export const EventsTeaser = () => (
  <Section
    eyebrow="Events"
    title="Yoga, Ayurveda, mountains and the sea"
    intro={<p>Add something special to your trip, or come just for the experience. Tell us your dates and we'll arrange the rest.</p>}
  >
    <ul className="flex flex-wrap justify-center gap-6">
      {EVENTS.map((event) => {
        const from = lowestPrice(event);
        return (
          <li key={event.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
            <HomeCard
              to={event.path}
              image={event.image}
              imageAlt={event.imageAlt}
              meta={[
                { icon: Clock, text: event.duration },
                { icon: MapPin, text: event.location.split(' · ')[0] },
              ]}
              title={event.title}
              text={event.tagline}
              price={
                from === null
                  ? <strong className="text-gray-900">Price on request</strong>
                  : <>From <strong className="text-gray-900"><Money usd={from} /></strong> per person</>
              }
            />
          </li>
        );
      })}
    </ul>
    <SeeAllLink to="/events">See all events</SeeAllLink>
  </Section>
);

/* ── FAQ ────────────────────────────────────────────────────────────────── */

export const HomeFaq = () => (
  <Section eyebrow="FAQ" title="Questions before you book" tone="sand">
    <Faq
      items={[
        { q: 'When can I travel?', a: 'Any time of year. Send us your preferred dates and we confirm availability and the final price within 24 hours.' },
        {
          q: 'Are there discounts for couples, families or groups?',
          a: `Yes, applied automatically: ${GROUP_DISCOUNTS.map((g) => `${g.audience.toLowerCase()} ${g.percent}% off`).join(', ')}.`,
        },
        {
          q: 'Can you plan a trip that is not one of your packages?',
          a: <>Yes. Use <Link to="/customize-package" className="font-semibold text-[#b45309] underline underline-offset-2">Build your own trip</Link> to choose your destinations, activities and dates, and we will send you a tailored plan.</>,
        },
        { q: 'What are the booking and cancellation terms?', a: 'We send the full booking and cancellation terms with your quote, before you pay anything.' },
      ]}
    />
  </Section>
);

export const StarRow = ({ rating }: { rating: number }) => (
  <span className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} aria-hidden="true" />
    ))}
  </span>
);
