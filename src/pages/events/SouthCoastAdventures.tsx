import type { ReactNode } from 'react';
import { Activity, Clock, MapPin, Sun, Tag, Users } from 'lucide-react';
import EventLayout from '@/components/events/EventLayout';
import {
  BulletList, Faq, Highlights, OptionCards, PhotoGallery, Section, Tabs,
} from '@/components/events/EventBlocks';
import { useSeo } from '@/hooks/use-seo';
import { useMoneyText } from '@/components/currency/currency-context';
import { EVENT_PHOTOS, lowestPrice, optionsIn, SOUTH_COAST, type EventPhoto } from '@/lib/events';

const P = EVENT_PHOTOS.southCoast;
const E = SOUTH_COAST;

const TabIntro = ({ photo, title, children }: { photo: EventPhoto; title: string; children: ReactNode }) => (
  <div className="mb-8 grid gap-6 md:grid-cols-[2fr_3fr] items-center">
    <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} loading="lazy" decoding="async" className="w-full h-56 sm:h-64 object-cover rounded-2xl" />
    <div>
      <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      <div className="mt-3 space-y-3 text-gray-700 leading-relaxed">{children}</div>
    </div>
  </div>
);

const SouthCoastAdventures = () => {
  const moneyText = useMoneyText();
  useSeo({
    title: 'South Coast Adventures | Snorkelling, Whale Watching & Surfing in Sri Lanka',
    description:
      'Snorkel the reef at Polhena, watch whales off Mirissa, learn to surf in Weligama, cycle through cinnamon country or take a safari in Udawalawe. Snorkelling $25 per person.',
    path: E.path,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: E.title,
      description: E.tagline,
      touristType: ['Adventure tourism', 'Wildlife tourism'],
      provider: { '@type': 'TravelAgency', name: 'Ceylon Holiday Trip', url: 'https://www.ceylonholidaytrip.com' },
    },
  });

  return (
    <EventLayout
      event={E}
      hero={P.banner}
      heroPosition={P.banner.position}
      facts={[
        { icon: Activity, label: 'Activities', value: 'Snorkel, whales, surf, safari, bike' },
        { icon: Clock, label: 'Duration', value: '1.5 hours to a day trip' },
        { icon: MapPin, label: 'Location', value: 'Weligama, Mirissa and nearby' },
        { icon: Sun, label: 'Sea season', value: 'Usually calmest November to April' },
        { icon: Users, label: 'Run by', value: 'A trusted local partner' },
        { icon: Tag, label: 'Price', value: `From ${moneyText(lowestPrice(E) ?? 0)} per person` },
      ]}
    >
      <Section
        eyebrow="Overview"
        title="Reef, waves and wildlife in one place"
        intro={
          <p>
            Sri Lanka's south coast packs a lot into a short stretch of shore. Swim over a coral reef in the morning,
            take a first surf lesson in Weligama Bay, or head inland to see wild elephants. Choose one activity or
            combine a few.
          </p>
        }
      >
        <Highlights
          items={[
            { title: 'Snorkel at Polhena', text: 'Coral, reef fish and often sea turtles.', photo: P.turtleClose },
            { title: 'Whales off Mirissa', text: 'By shared boat or your own speed boat.', photo: P.whale },
            { title: 'Surf Weligama Bay', text: 'A favourite place to stand up for the first time.', photo: P.surf },
            { title: 'Udawalawe safari', text: 'Wild elephants in open grassland.', photo: P.elephants },
          ]}
        />
      </Section>

      <Section
        id="options"
        eyebrow="Choose your activity"
        title="Activities and prices"
        intro={<p>Tap <strong>Choose</strong> on any option to add it to your booking request. You can mention extra activities in your message.</p>}
        tone="sand"
      >
        <Tabs
          label="Activity types"
          tabs={[
            {
              id: 'snorkelling',
              label: 'Snorkelling',
              content: (
                <>
                  <TabIntro photo={P.turtleSun} title="Guided snorkelling at Polhena Beach">
                    <p>Explore the reef with a guide who knows it well. Look out for:</p>
                    <BulletList items={['Sea turtles', 'Colourful coral', 'Reef fish and starfish']} />
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Snorkelling')} />
                </>
              ),
            },
            {
              id: 'whales',
              label: 'Whale watching',
              content: (
                <>
                  <TabIntro photo={P.whale} title="Whale watching from Mirissa">
                    <p>Head out to sea to look for whales in their natural home. Join a shared boat, or book a private speed boat for up to 6 people.</p>
                    <p>These are wild animals, so sightings are never guaranteed.</p>
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Whale watching')} />
                </>
              ),
            },
            {
              id: 'surfing',
              label: 'Surfing',
              content: (
                <>
                  <TabIntro photo={P.surf} title="Surfing in Weligama Bay">
                    <p>Weligama's sandy bay is one of the best-known places in Sri Lanka to learn. Take a lesson if you are new, or go straight in if you already surf.</p>
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Surfing')} />
                </>
              ),
            },
            {
              id: 'safari',
              label: 'Safari',
              content: (
                <>
                  <TabIntro photo={P.elephants} title="Udawalawe National Park">
                    <p>The park was created around the Udawalawe Reservoir to give wild animals a safe home and protect the land that feeds the water. Today it is best known for its elephants.</p>
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Safari')} />
                </>
              ),
            },
            {
              id: 'bike',
              label: 'Village bike tour',
              content: (
                <>
                  <TabIntro photo={P.palmRoad} title="Cycle through village life">
                    <p>Ride with a local guide and see the countryside behind the beaches:</p>
                    <BulletList items={['A cinnamon plantation and factory', 'Black pepper growing', 'A village lake', 'A Buddhist temple']} />
                  </TabIntro>
                  <OptionCards options={optionsIn(E, 'Village bike tour')} />
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section eyebrow="Gallery" title="The south coast in pictures">
        <PhotoGallery photos={[P.hero, P.whale, P.surf, P.elephants, P.turtleSun, P.turtleClose, P.palmRoad]} />
      </Section>

      <Section eyebrow="FAQ" title="Good to know" tone="sand">
        <Faq
          items={[
            { q: 'When is the best time to go?', a: 'The sea on the south coast is usually calmest from about November to April. Outside those months, ask us and we will tell you which activities are running.' },
            { q: 'Will I definitely see whales or turtles?', a: 'No one can promise it, because they are wild animals. We will tell you what has been seen recently when we confirm your booking.' },
            { q: 'How is the private speed boat priced?', a: 'Per boat, for up to 6 people. A group of 8 needs two boats; the booking form works this out for you.' },
            { q: 'Is transport included?', a: 'Harbour transfers are included with the private speed boat. Snorkelling does not include transport or meals. For anything else, tell us where you are staying and we will include it in your quote.' },
            { q: 'Do I need to know how to swim?', a: 'Please tell us in your booking request if anyone in your group is not a confident swimmer, so we can advise on the right activity.' },
            { q: 'What are the booking and cancellation terms?', a: 'We send the full booking and cancellation terms with your quote, before you pay anything.' },
          ]}
        />
      </Section>
    </EventLayout>
  );
};

export default SouthCoastAdventures;
