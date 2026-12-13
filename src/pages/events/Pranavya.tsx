import { Clock, Leaf, MapPin, Tag, Users, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import EventLayout from '@/components/events/EventLayout';
import {
  BulletList, Faq, Highlights, IncludedList, OptionCards, PartnerCredit, PhotoGallery, Section, Timeline,
} from '@/components/events/EventBlocks';
import { useSeo } from '@/hooks/use-seo';
import { useMoneyText } from '@/components/currency/currency-context';
import { EVENT_PHOTOS, PRANAVYA, lowestPrice } from '@/lib/events';

const P = EVENT_PHOTOS.pranavya;

const COVERS = [
  { title: 'Yogic breathwork', items: ['Alkaline breathing', 'Shamanic breathing', 'Wim Hof breathing', 'Box breathing'] },
  { title: 'Yoga exercises', items: ['Tree pose', 'Mountain pose', 'Horse stance', 'Warrior pose and more'] },
  { title: 'Nature meditation', items: ['Mindfulness in the present moment', 'Gratitude to Mother Nature', 'Water element yogic awareness'] },
];

const LOCATIONS = [
  { name: 'Belihuloya', text: 'Nestled in the south-western mountain range, with rare biodiversity and landscapes found nowhere else.', photo: P.forest },
  { name: 'Bambarakanda', text: 'At 263 m, the tallest waterfall in Sri Lanka. The range hides three waterfalls on the Pranavya trail.', photo: P.bambarakanda },
  { name: 'Baker\'s Bend', text: 'A horseshoe bend named after the British governor Samuel Baker. Today, a 360° view at 5,000 ft.', photo: P.viewpoint },
  { name: 'Samanala Reservoir', text: 'Built for hydroelectric power, now loved for its calm water and mindfulness kayaking.', photo: EVENT_PHOTOS.adventures.kayaking },
];

const Pranavya = () => {
  const moneyText = useMoneyText();
  useSeo({
    title: 'One-Day Pranavya | Yoga & Nature Day in Belihuloya, Sri Lanka',
    description:
      'A 7-hour holistic day in Belihuloya: about 3 hours of yoga, breathwork and meditation with a waterfall hike, mountain safari or kayaking. Meals included. From $45 per person.',
    path: PRANAVYA.path,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: PRANAVYA.title,
      description: PRANAVYA.tagline,
      touristType: ['Wellness tourism', 'Adventure tourism'],
      provider: { '@type': 'TravelAgency', name: 'Ceylon Holiday Trip', url: 'https://www.ceylonholidaytrip.com' },
    },
  });

  return (
    <EventLayout
      event={PRANAVYA}
      hero={P.hero}
      facts={[
        { icon: Clock, label: 'Duration', value: 'About 7 hours' },
        { icon: MapPin, label: 'Location', value: 'Belihuloya' },
        { icon: Users, label: 'Group size', value: 'Minimum 5 people' },
        { icon: Leaf, label: 'Level', value: 'Designed for beginners' },
        { icon: Utensils, label: 'Meals', value: 'Breakfast, snacks, lunch' },
        { icon: Tag, label: 'Price', value: `From ${moneyText(lowestPrice(PRANAVYA) ?? 0)} per person` },
      ]}
    >
      <Section
        eyebrow="Overview"
        title="Mind, body and soul in one day"
        intro={
          <p>
            Pranavya is a holistic travel day: yoga, breathwork and meditation at waterfalls and mountain viewpoints,
            paired with a hike, a jeep safari or a kayak on the reservoir. Crisp mountain air and clear springs do the rest.
          </p>
        }
      >
        <Highlights
          items={[
            { title: 'Yoga at the falls', text: 'Stretch and flow beside crystal-clear mountain water.', photo: P.pose },
            { title: 'Breathwork that works', text: 'Four techniques, from box breathing to Wim Hof.', photo: P.meditation },
            { title: 'Forest meditation', text: 'Stillness among the tall pines of Belihuloya.', photo: P.forest },
            { title: 'Views at 5,000 ft', text: 'Group practice with the hills spread below you.', photo: P.viewpoint },
          ]}
        />
      </Section>

      <Section
        id="options"
        eyebrow="Choose your day"
        title="Three ways to spend your Pranavya"
        intro={<p>Every option includes the full yoga programme and meals. Pick the adventure that suits your group.</p>}
        tone="sand"
      >
        <OptionCards options={PRANAVYA.options} footnote="Minimum 5 participants. Prefer something different? We design custom programmes on request." />
      </Section>

      <Section eyebrow="The day" title="How a Pranavya day flows" intro={<p>The exact order depends on the programme you choose.</p>}>
        <Timeline
          items={[
            { label: 'Start', title: 'Breakfast and welcome', text: <p>Meet your guide and instructors over breakfast in Belihuloya.</p> },
            { label: 'Adventure', title: 'Hike, safari or kayak', text: <p>Head out to Bambarakanda, Baker's Bend or the Samanala reservoir.</p>, photo: P.bambarakanda },
            { label: 'Practice', title: 'About 3 hours of yoga, breathwork and meditation', text: <p>Sessions in nature, guided at a pace that suits beginners.</p>, photo: P.viewpoint },
            { label: 'Close', title: 'Lunch and reflection', text: <p>Lunch together, with snacks along the way. The whole day is about 7 hours.</p>, photo: P.lunch },
          ]}
        />
      </Section>

      <Section eyebrow="What you'll practise" title="Techniques you'll take home" tone="sand">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COVERS.map((c) => (
            <div key={c.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">{c.title}</h3>
              <BulletList items={c.items} />
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Locations" title="Where it happens">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {LOCATIONS.map((l) => (
            <li key={l.name} className="flex gap-4">
              <img src={l.photo.src} alt={l.photo.alt} loading="lazy" decoding="async" className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-2xl object-cover" />
              <div>
                <h3 className="font-bold text-gray-900">{l.name}</h3>
                <p className="mt-1 text-sm text-gray-700 leading-relaxed">{l.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Gallery" title="Moments from Pranavya days" tone="sand">
        <PhotoGallery photos={[P.pose, P.forest, P.viewpoint, P.lunch, P.meditation, P.bambarakanda, P.hero]} />
      </Section>

      <Section eyebrow="What's covered" title="Included in every Pranavya day">
        <IncludedList
          included={[
            'A 7-hour nature excursion',
            'About 3 hours of yoga, breathwork and meditation',
            'Your choice of hike, mountain safari or kayaking',
            'Breakfast, snacks and lunch',
          ]}
          excluded={['Transport to Belihuloya (we can arrange it)', 'Accommodation', 'Travel insurance', 'Personal expenses and tips']}
        />
        <p className="mt-5 text-sm text-gray-600">
          Staying overnight? See places to stay on <Link to="/events/belihuloya-adventures" className="font-semibold text-[#b45309] underline underline-offset-2">Belihuloya Adventures</Link>.
        </p>
      </Section>

      <Section eyebrow="Your guide" title="Who leads it" tone="sand">
        <PartnerCredit photo={P.meditation} />
      </Section>

      <Section eyebrow="FAQ" title="Good to know">
        <Faq
          items={[
            { q: 'Do I need yoga experience?', a: 'No. Pranavya is designed for beginners, and instructors adapt every session to the group.' },
            { q: 'What is the minimum group size?', a: 'Five people. If your group is smaller, send a booking request anyway and we will try to match you with others.' },
            { q: 'How hard is the Bambarakanda hike?', a: 'It is rated beginner level. Wear good walking shoes; the path can be wet near the falls.' },
            { q: 'What should I bring?', a: 'Comfortable clothes you can move in, walking shoes, a water bottle, sunscreen and a light rain jacket.' },
            { q: 'Can the programme be customised?', a: 'Yes. Tell us what you have in mind in your booking request and we will design a day for your group.' },
            { q: 'What are the booking and cancellation terms?', a: 'We send the full booking and cancellation terms with your quote, before you pay anything.' },
          ]}
        />
      </Section>
    </EventLayout>
  );
};

export default Pranavya;
