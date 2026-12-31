import { CalendarDays, Leaf, MapPin, Tag, Users, Utensils } from 'lucide-react';
import EventLayout from '@/components/events/EventLayout';
import {
  BulletList, Faq, Highlights, IncludedList, PartnerCredit, PhotoGallery, Section, Timeline,
} from '@/components/events/EventBlocks';
import { useSeo } from '@/hooks/use-seo';
import { EVENT_PHOTOS, PARTNER, YOGA_RETREAT } from '@/lib/events';

const P = EVENT_PHOTOS.retreat;

const DAILY_RHYTHM = [
  { time: '6:30 AM', activity: 'Sunrise yoga & pranayama' },
  { time: '8:30 AM', activity: 'Ayurvedic breakfast' },
  { time: '10:00 AM', activity: 'Workshop or excursion' },
  { time: '4:30 PM', activity: 'Yin yoga & meditation' },
  { time: '7:00 PM', activity: 'Dinner & sharing circle' },
];

const EXCURSIONS = [
  { element: 'Water', title: 'Waterfall hike', text: 'Bambarakanda, the tallest waterfall in Sri Lanka, with yoga at its base.' },
  { element: 'Spirit', title: 'Ancient temples', text: 'Temples over 1,000 years old, with a blessing from a monk.' },
  { element: 'Fire', title: 'Sri Pada night hike', text: 'A midnight climb to watch the sunrise above the clouds.' },
];

const WHY_SRI_LANKA = [
  { title: 'Island of healing', text: 'More than 3,000 years of Ayurveda.' },
  { title: 'Nature is the studio', text: 'Mountains, rivers, forests and beaches instead of walls.' },
  { title: 'A sacred land', text: 'From 2,000-year-old temples to Sri Pada.' },
  { title: 'Small island, big journey', text: 'Coast, mountains and ocean in 10 days.' },
  { title: 'Safe and welcoming', text: 'Warm people, with vegan and Ayurvedic food.' },
  { title: 'Affordable luxury', text: 'Private resort and private guides.' },
];

const YogaRetreat = () => {
  useSeo({
    title: 'Sri Lanka Yoga Retreat | 10 Days in Negombo, Belihuloya & Matara',
    description:
      'A 10-day small-group yoga retreat in Sri Lanka: Ayurvedic healing in Negombo, six nights of practice in the Belihuloya mountains and ocean yoga in Matara. Led by Yoga with Shyam.',
    path: YOGA_RETREAT.path,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: YOGA_RETREAT.title,
      description: YOGA_RETREAT.tagline,
      touristType: ['Wellness tourism', 'Yoga retreat'],
      provider: { '@type': 'TravelAgency', name: 'Ceylon Holiday Trip', url: 'https://www.ceylonholidaytrip.com' },
    },
  });

  return (
    <EventLayout
      event={YOGA_RETREAT}
      hero={P.banner}
      heroPosition={P.banner.position}
      facts={[
        { icon: CalendarDays, label: 'Duration', value: '10 days, 9 nights' },
        { icon: MapPin, label: 'Places', value: 'Negombo, Belihuloya, Matara' },
        { icon: Users, label: 'Group size', value: '10-12 people' },
        { icon: Leaf, label: 'Focus', value: 'Yoga, breathwork, Ayurveda' },
        { icon: Utensils, label: 'Meals', value: 'Ayurvedic food daily' },
        { icon: Tag, label: 'Price', value: 'On request' },
      ]}
    >
      <Section
        eyebrow="Overview"
        title="Yoga in nature, not in a studio"
        intro={
          <p>
            Ten days that move from Ayurvedic healing on the west coast to six nights of practice in the Belihuloya
            mountains, ending with sunrise yoga on the southern beaches. Groups stay small, and every transfer, hotel
            and meal is arranged for you.
          </p>
        }
      >
        <Highlights
          items={[
            { title: 'Sunrise above the clouds', text: 'A midnight climb up Sri Pada to greet the dawn.', photo: P.sriPada },
            { title: 'Practice with a view', text: 'An open-air yoga deck facing forest and mountains.', photo: P.pavilion },
            { title: 'Waterfall yoga', text: 'Breath and flow at the foot of Bambarakanda.', photo: P.falls },
            { title: 'Ayurvedic healing', text: 'Warm herbal-oil massage to release the journey.', photo: P.massage },
          ]}
        />
      </Section>

      <Section eyebrow="Itinerary" title="Your 10 days, step by step" tone="sand">
        <Timeline
          items={[
            {
              label: 'Day 1 · Negombo',
              title: 'Arrive, breathe, let go',
              photo: P.massage,
              text: (
                <>
                  <p>We meet you at the airport with garlands, then it's 15 minutes to Negombo, a calm beach town.</p>
                  <div className="mt-3"><BulletList items={[
                    'Afternoon: Ayurvedic full-body massage with warm herbal oils',
                    'Evening: welcome circle, dinner and rest',
                  ]} /></div>
                </>
              ),
            },
            {
              label: 'Days 2-7 · Belihuloya',
              title: 'Six nights in the mountains',
              photo: P.pavilion,
              text: <p>A nature resort with clean air, misty mornings and an open-air yoga deck.</p>,
              children: (
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-3">A typical day</h4>
                    <dl className="space-y-2">
                      {DAILY_RHYTHM.map((r) => (
                        <div key={r.time} className="flex gap-3 text-sm">
                          <dt className="w-[4.5rem] shrink-0 font-semibold text-[#b45309]">{r.time}</dt>
                          <dd className="text-gray-700">{r.activity}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-3">Three sacred excursions</h4>
                    <ul className="space-y-3">
                      {EXCURSIONS.map((e) => (
                        <li key={e.title} className="text-sm">
                          <p className="font-semibold text-gray-900">{e.title} <span className="font-normal text-[#b45309]">· {e.element}</span></p>
                          <p className="text-gray-700">{e.text}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ),
            },
            {
              label: 'Days 8-9 · Matara',
              title: 'Mountains ground you, the ocean opens you',
              photo: P.matara,
              text: <BulletList items={[
                'Beach yoga at sunrise',
                'Closing sunset meditation',
                'Free time to swim, surf or rest',
                'Celebration dinner on the beach',
              ]} />,
            },
            {
              label: 'Day 10',
              title: 'Departure',
              text: <p>Transfer to the airport, rested and restored.</p>,
            },
          ]}
        />
      </Section>

      <Section eyebrow="Gallery" title="A glimpse of the journey">
        <PhotoGallery photos={[P.hero, P.pavilion, P.falls, P.matara, P.sriPada, P.temple, P.massage, P.negombo, P.palms, P.sunset]} />
      </Section>

      <Section eyebrow="Why Sri Lanka" title="Not just a destination. A teacher." tone="sand">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {WHY_SRI_LANKA.map((w, i) => (
            <li key={w.title} className="flex gap-4">
              <span className="text-3xl font-bold text-amber-300 font-poppins leading-none">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block font-bold text-gray-900">{w.title}</span>
                <span className="text-gray-700">{w.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="What's covered" title="Included in your retreat">
        <IncludedList
          included={[
            'All transfers in Sri Lanka, including airport pick-up',
            'Hotels for 9 nights',
            'Ayurvedic meals every day',
            `Daily yoga, breathwork and meditation with ${PARTNER.name}`,
            'Local guides, monks and doctors',
            'Ayurvedic massage on arrival and the three excursions',
          ]}
          excluded={['International flights', 'Travel insurance', 'Personal expenses and tips']}
        />
      </Section>

      <Section eyebrow="Your guide" title="Who leads it" tone="sand">
        <PartnerCredit photo={P.pavilion} />
      </Section>

      <Section eyebrow="FAQ" title="Good to know">
        <Faq
          items={[
            { q: 'When does the retreat run?', a: 'Year-round, on dates that suit your group. Tell us your preferred dates in your booking request.' },
            { q: 'How big are the groups?', a: 'Small: 10 to 12 people, so every guest gets personal attention.' },
            { q: 'How much does it cost?', a: 'The price depends on your dates and group size. We send a full quote within 24 hours of your booking request.' },
            { q: 'What food is served?', a: 'Ayurvedic meals every day. Vegan options are available; tell us about any dietary needs.' },
            { q: 'What should I bring?', a: 'Comfortable clothes for yoga, walking shoes, a warm layer for the Sri Pada night climb, sunscreen and a reusable water bottle.' },
            { q: 'What are the booking and cancellation terms?', a: 'We send the full booking and cancellation terms with your quote, before you pay anything.' },
          ]}
        />
      </Section>
    </EventLayout>
  );
};

export default YogaRetreat;
