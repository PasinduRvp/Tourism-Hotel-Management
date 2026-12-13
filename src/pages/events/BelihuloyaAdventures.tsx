import type { ReactNode } from 'react';
import { Activity, BedDouble, Clock, Gauge, MapPin, Tag } from 'lucide-react';
import EventLayout from '@/components/events/EventLayout';
import {
  BulletList, Faq, Highlights, OptionCards, PhotoGallery, Section, Tabs,
} from '@/components/events/EventBlocks';
import { useSeo } from '@/hooks/use-seo';
import { useMoneyText } from '@/components/currency/currency-context';
import Money from '@/components/currency/Money';
import {
  BELIHULOYA_ADVENTURES, BELIHULOYA_STAYS, CAMPING_INCLUDES, EVENT_PHOTOS, HIKING_INCLUDES,
  lowestPrice, optionsIn, type EventPhoto,
} from '@/lib/events';

const P = EVENT_PHOTOS.adventures;
const E = BELIHULOYA_ADVENTURES;

const TabIntro = ({ photo, title, children }: { photo: EventPhoto; title: string; children: ReactNode }) => (
  <div className="mb-8 grid gap-6 md:grid-cols-[2fr_3fr] items-center">
    <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="w-full h-56 sm:h-64 object-cover rounded-2xl" />
    <div>
      <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      <div className="mt-3 text-gray-700 leading-relaxed">{children}</div>
    </div>
  </div>
);

const BelihuloyaAdventures = () => {
  const moneyText = useMoneyText();
  useSeo({
    title: 'Belihuloya Adventures | Hiking, Camping, Jeep Safari & Kayaking',
    description:
      'Guided waterfall hikes, overnight camping, mountain jeep safaris and kayaking on Samanalawawa in Belihuloya, Sri Lanka. Hiking from $24 per person, with places to stay from budget to luxury.',
    path: E.path,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: E.title,
      description: E.tagline,
      touristType: ['Adventure tourism', 'Eco tourism'],
      provider: { '@type': 'TravelAgency', name: 'Ceylon Holiday Trip', url: 'https://www.ceylonholidaytrip.com' },
    },
  });

  return (
    <EventLayout
      event={E}
      hero={P.hero}
      facts={[
        { icon: Activity, label: 'Activities', value: 'Hike, camp, safari, kayak' },
        { icon: Clock, label: 'Duration', value: '30 minutes to overnight' },
        { icon: MapPin, label: 'Location', value: 'Belihuloya' },
        { icon: Gauge, label: 'Level', value: 'Beginner to pro' },
        { icon: BedDouble, label: 'Stays', value: '12 hotels, budget to luxury' },
        { icon: Tag, label: 'Price', value: `From ${moneyText(lowestPrice(E) ?? 0)} per person` },
      ]}
    >
      <Section
        eyebrow="Overview"
        title="Waterfalls, cloud forest and big views"
        intro={
          <p>
            Belihuloya sits on the edge of the hill country. Pick one adventure or combine several, from a 30-minute
            paddle to a night under the stars, and add a place to stay.
          </p>
        }
      >
        <Highlights
          items={[
            { title: 'Waterfall hikes', text: 'Four guided trails, from easy to expert.', photo: P.hiking },
            { title: 'A night under the stars', text: 'Camping with every meal and all the gear.', photo: P.camping },
            { title: 'Mountain jeep safari', text: 'Rugged tracks to viewpoints and falls.', photo: P.safari },
            { title: 'Kayak Samanalawawa', text: 'Paddle the calm reservoir at your own pace.', photo: P.kayaking },
          ]}
        />
      </Section>

      <Section
        id="options"
        eyebrow="Choose your adventure"
        title="Activities and prices"
        intro={<p>Tap <strong>Choose</strong> on any option to add it to your booking request. You can mention extra activities in your message.</p>}
        tone="sand"
      >
        <Tabs
          label="Adventure types"
          tabs={[
            {
              id: 'hiking',
              label: 'Hiking',
              content: (
                <>
                  <TabIntro photo={P.summit} title="Guided hiking">
                    <p className="mb-3">One price for every trail. Each hike includes:</p>
                    <BulletList items={HIKING_INCLUDES} />
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Hiking')} />
                </>
              ),
            },
            {
              id: 'camping',
              label: 'Night camping',
              content: (
                <>
                  <TabIntro photo={P.camping} title="Overnight camping">
                    <p className="mb-3">Choose a camp to match your fitness. Each night includes:</p>
                    <BulletList items={CAMPING_INCLUDES} />
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Night camping')} />
                </>
              ),
            },
            {
              id: 'safari',
              label: 'Mountain safari',
              content: (
                <>
                  <TabIntro photo={P.safari} title="Mountain jeep safari">
                    <p>Priced per jeep, which carries up to 8 people. Larger groups simply take more jeeps.</p>
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Mountain safari')} />
                </>
              ),
            },
            {
              id: 'kayaking',
              label: 'Kayaking',
              content: (
                <>
                  <TabIntro photo={P.kayaking} title="Kayaking Samanalawawa">
                    <p>Paddle the Samanala reservoir for half an hour or join a full 7-hour expedition. Priced per person.</p>
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Kayaking Samanalawawa')} />
                </>
              ),
            },
            {
              id: 'stays',
              label: 'Places to stay',
              content: (
                <>
                  <TabIntro photo={P.stays} title="Where to stay in Belihuloya">
                    <p>Bed and breakfast, price per room per night. Mention your choice in your booking request and we'll book it with your adventure.</p>
                  </TabIntro>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {BELIHULOYA_STAYS.map((tier) => (
                      <div key={tier.tier} className="rounded-2xl bg-white p-5 shadow-sm">
                        <h4 className="font-bold text-gray-900 mb-3">{tier.tier}</h4>
                        <ul className="divide-y divide-gray-100">
                          {tier.hotels.map((h) => (
                            <li key={h.name} className="flex items-center justify-between gap-3 py-2.5">
                              <span className="text-gray-800">{h.name}</span>
                              <span className="font-semibold text-gray-900 whitespace-nowrap">
                                {h.price === null ? 'On request' : <Money usd={h.price} />}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section eyebrow="Gallery" title="Belihuloya in pictures">
        <PhotoGallery photos={[P.hero, P.camping, P.safari, P.summit, P.kayaking, P.hiking, P.stays]} />
      </Section>

      <Section eyebrow="FAQ" title="Good to know" tone="sand">
        <Faq
          items={[
            { q: 'Which activities suit beginners?', a: 'The Bambarakanda Waterfall Hunt hike and the Wali Wanguwa camp, which you can reach by vehicle. Kayaking needs no experience.' },
            { q: 'How is the mountain safari priced?', a: 'Per jeep, for up to 8 people. A group of 10 needs two jeeps; the booking form works this out for you.' },
            { q: 'Can I combine activities and a stay?', a: 'Yes. Choose your main activity, then list anything else, including a hotel, in your message. We will send one quote for everything.' },
            { q: 'What should I bring?', a: 'Walking shoes, comfortable clothes, a water bottle, sunscreen and a light rain jacket. For camping, a warm layer for the night.' },
            { q: 'What are the booking and cancellation terms?', a: 'We send the full booking and cancellation terms with your quote, before you pay anything.' },
          ]}
        />
      </Section>
    </EventLayout>
  );
};

export default BelihuloyaAdventures;
