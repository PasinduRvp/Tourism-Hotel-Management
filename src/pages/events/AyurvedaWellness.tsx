import { Link } from 'react-router-dom';
import { CalendarDays, GraduationCap, Leaf, MapPin, Stethoscope, Tag } from 'lucide-react';
import EventLayout from '@/components/events/EventLayout';
import {
  BulletList, Faq, Highlights, OptionCards, PhotoGallery, Section, Timeline,
} from '@/components/events/EventBlocks';
import { useSeo } from '@/hooks/use-seo';
import { useMoneyText } from '@/components/currency/currency-context';
import { AYURVEDA, EVENT_PHOTOS, lowestPrice } from '@/lib/events';

const P = EVENT_PHOTOS.ayurveda;
const E = AYURVEDA;

const AyurvedaWellness = () => {
  const moneyText = useMoneyText();
  const from = lowestPrice(E);
  useSeo({
    title: 'Ayurveda Wellness in Sri Lanka | Dr. Madhuwanthi Thalpehewa',
    description:
      'Ayurvedic consultations, herbal oil massage, herbal steam baths and personal wellness guidance in Sri Lanka with Dr. Madhuwanthi Thalpehewa, a qualified Ayurveda practitioner.',
    path: E.path,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: E.title,
      description: E.tagline,
      touristType: ['Wellness tourism'],
      provider: { '@type': 'TravelAgency', name: 'Ceylon Holiday Trip', url: 'https://www.ceylonholidaytrip.com' },
    },
  });

  return (
    <EventLayout
      event={E}
      hero={P.hero}
      heroPosition={P.hero.position}
      facts={[
        { icon: Stethoscope, label: 'With', value: 'Dr. Madhuwanthi Thalpehewa' },
        { icon: GraduationCap, label: 'Qualified', value: 'University of Colombo' },
        { icon: Leaf, label: 'Focus', value: 'Traditional Ayurveda' },
        { icon: CalendarDays, label: 'When', value: 'By appointment' },
        { icon: MapPin, label: 'Place', value: 'Sri Lanka, confirmed when you book' },
        { icon: Tag, label: 'Price', value: from === null ? 'On request' : `From ${moneyText(from)} per person` },
      ]}
    >
      <Section
        eyebrow="Overview"
        title="Care that starts with you"
        intro={
          <p>
            Ayurveda is Sri Lanka's traditional system of health and wellbeing. Meet a qualified practitioner, talk
            about how you feel, and enjoy treatments chosen for you. It is a calm addition to any holiday.
          </p>
        }
      >
        <Highlights
          square
          items={[
            { title: 'A qualified doctor', text: 'Five years of Ayurvedic medical practice.', photo: P.checkUp },
            { title: 'Herbal preparations', text: 'Traditional herbs and oils, prepared by hand.', photo: P.herbalBowl },
            { title: 'Wooden steam bath', text: 'A traditional way to warm and relax the body.', photo: P.steamBath },
            { title: 'Personal attention', text: 'Treatments chosen around your needs.', photo: P.treatment },
          ]}
        />
      </Section>

      <Section
        id="options"
        eyebrow="Choose your treatment"
        title="Treatments and prices"
        intro={<p>Tap <strong>Choose</strong> on any treatment to add it to your booking request. Would you like more than one? Tell us in your message.</p>}
        tone="sand"
      >
        <OptionCards options={E.options} footnote="The doctor confirms which treatments are suitable for you before you begin." />
      </Section>

      <Section eyebrow="Your visit" title="What to expect">
        <Timeline
          items={[
            { label: 'Step 1', title: 'Send a booking request', text: <p>Choose a treatment and your preferred date. We confirm the time, place and price.</p> },
            { label: 'Step 2', title: 'Talk with the doctor', photo: P.hero, text: <p>Dr. Madhuwanthi asks about your health and habits, and answers your questions in private.</p> },
            { label: 'Step 3', title: 'Enjoy your treatment', photo: P.doctorSteam, text: <p>Relax with the treatment that you and the doctor have agreed on.</p> },
            { label: 'Step 4', title: 'Take it home', text: <p>Ask for simple Ayurvedic lifestyle guidance to follow after your holiday.</p> },
          ]}
        />
      </Section>

      <Section eyebrow="Your practitioner" title="Meet Dr. Madhuwanthi" tone="sand">
        <div className="grid gap-8 md:grid-cols-[280px_1fr] items-center">
          <img src="/dr-madhuwanthi.webp" alt="Dr. Madhuwanthi Thalpehewa" loading="lazy" decoding="async" className="w-full max-w-[280px] aspect-square object-cover rounded-2xl" />
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Dr. Madhuwanthi Thalpehewa</h3>
            <p className="font-semibold text-[#b45309]">Ayurveda Medical Practitioner</p>
            <div className="mt-4">
              <BulletList items={[
                'Bachelor of Ayurvedic Medicine, University of Colombo',
                'Five years of professional experience',
                'Consultations, herbal oil therapies and wellness guidance',
              ]} />
            </div>
            <blockquote className="mt-5 border-l-4 border-amber-300 pl-4 text-lg italic text-gray-700">
              “We believe that true wellness begins with understanding the individual.”
            </blockquote>
            <Link to="/about" className="mt-5 inline-block font-semibold text-[#b45309] underline underline-offset-4 hover:text-[#dc2626]">Meet the rest of our team</Link>
          </div>
        </div>
      </Section>

      <Section eyebrow="Gallery" title="Inside the clinic">
        <PhotoGallery photos={[P.hero, P.steamBath, P.herbalBowl, P.treatment, P.table, P.checkUp, P.doctorSteam]} />
      </Section>

      <Section eyebrow="FAQ" title="Good to know" tone="sand">
        <Faq
          items={[
            { q: 'Do I need to be ill to book?', a: 'No. Many guests come simply to relax and learn about Ayurveda.' },
            { q: 'I am pregnant, take medicine or have a health condition. Can I book?', a: 'Please speak to the doctor first, because some treatments may not be suitable. Write "I would like to speak to the doctor first" in your message. There is no need to send us medical details.' },
            { q: 'Can Ayurveda replace my usual medical care?', a: 'No. These treatments support general wellbeing. Do not stop any prescribed medicine, and see your own doctor or a hospital for urgent or serious problems.' },
            { q: 'Where is the clinic?', a: 'In Sri Lanka. We confirm the exact place and how to get there when we reply to your booking request.' },
            { q: 'Can I add this to a tour package?', a: 'Yes. Tell us which tour you are interested in and we will fit your visit into the plan.' },
            { q: 'What are the booking and cancellation terms?', a: 'We send the full booking and cancellation terms with your quote, before you pay anything.' },
          ]}
        />
      </Section>
    </EventLayout>
  );
};

export default AyurvedaWellness;
