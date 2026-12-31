import { Link } from 'react-router-dom';
import { Award, Globe, Heart, Mail, Phone, Star, Users } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/shared-ui/PageHero';
import { BTN_OUTLINE, BTN_PRIMARY } from '../components/shared-ui/styles';
import { Section } from '../components/events/EventBlocks';
import { useSeo } from '../hooks/use-seo';

// Stable keys for the five-star rating rows
const RATING_STARS = ['star-1', 'star-2', 'star-3', 'star-4', 'star-5'];

const VALUES = [
  { icon: Heart, title: 'Passion', text: 'We are passionate about Sri Lanka and love sharing its beauty with the world.' },
  { icon: Award, title: 'Excellence', text: 'We strive for excellence in every aspect of our service and experiences.' },
  { icon: Users, title: 'Community', text: 'We support local communities and promote sustainable tourism practices.' },
  { icon: Globe, title: 'Sustainability', text: "We are committed to protecting Sri Lanka's natural beauty for future generations." },
];

type TeamMember = {
  name: string;
  role: string;
  photo: string;
  photoAlt: string;
  bio: string;
  tags: string[];
  /** Leave out when there is no number to publish. */
  phone?: { tel: string; display: string };
  /** False hides the star rating, for someone with no reviews yet. */
  rated?: boolean;
};

const TEAM: TeamMember[] = [
  {
    name: 'Mr.S.Pradeep',
    role: 'Founder & CEO',
    photo: '/sp.jpeg',
    photoAlt: 'Founder',
    bio: 'With years of experience in the UK tourism industry, Mr.S.Pradeep leads his travel agency with passion and professionalism. His agency specializes in organizing unforgettable tours to Sri Lanka, helping travelers from the UK experience the island\'s breathtaking landscapes, vibrant culture, and warm hospitality.',
    tags: ['Travel Agency Director', 'Tourism Consultant'],
    phone: { tel: 'tel:+447460511586', display: '+44 7460 511586' },
  },
  {
    name: 'Mr.Vimukthi ( HESHU )',
    role: 'Sri Lanka Operations Manager',
    photo: '/mr_wimukthi.jpg',
    photoAlt: 'Sri Lanka Operations Manager',
    bio: "With a deep understanding of Sri Lanka's diverse culture, heritage, and destinations, Mr. Vimukthi manages all ground operations for the agency within Sri Lanka. He coordinates with local guides, hotels, and transport services to deliver exceptional experiences for tourists arriving through the agency.",
    tags: ['Tourism Expert', 'Local Operations Coordinator'],
    phone: { tel: 'tel:+94757703941', display: '+94 75 770 3941' },
  },
  {
    name: 'Mr. Sanjeewa',
    role: 'UK Operations Manager',
    photo: '/sanjeewa.jpeg',
    photoAlt: 'Customer Relations Manager',
    bio: 'With excellent communication skills and a naturally warm, inviting approach, Mr. Sanjeewa makes every client feel valued from their very first inquiry. He takes the time to understand each person’s preferences and designs tailor-made itineraries that truly delight and exceed expectations.',
    tags: ['Client Relations', 'Itinerary Specialist'],
    phone: { tel: 'tel:+447735251491', display: '+44 7735 251491' },
  },
  {
    name: 'Dr. Madhuwanthi Thalpehewa',
    role: 'Ayurveda Medical Practitioner',
    photo: '/dr-madhuwanthi.webp',
    photoAlt: 'Dr. Madhuwanthi Thalpehewa, Ayurveda medical practitioner',
    bio: 'Dr. Madhuwanthi holds a Bachelor of Ayurvedic Medicine degree from the University of Colombo and has five years of professional experience. She offers personal consultations, traditional herbal oil therapies and wellness guidance, with care shaped around each guest\'s individual needs.',
    tags: ['Ayurvedic Consultations', 'Herbal Oil Therapies', 'Wellness Guidance'],
    rated: false,
  },
];

const EMAIL = 'ceylonholidaytrip@gmail.com';

const About = () => {
  useSeo({
    title: 'About Ceylon Holiday Trip | Sri Lanka Tour Operator',
    description:
      'Meet the team behind Ceylon Holiday Trip, a Sri Lanka tour operator running tailor-made private tours with experienced local driver-guides.',
    path: '/about',
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="main">
        <PageHero
          eyebrow="About us"
          title="CEYLON HOLIDAY TRIP"
          image={{ src: '/bbb.webp', alt: 'Waterfall in the forested Sri Lankan hills' }}
          intro={
            <p>
              Discover the pearl of the Indian Ocean with our expert guidance and passionate commitment to showcasing
              Sri Lanka's natural beauty and rich heritage.
            </p>
          }
        />

        <Section eyebrow="Our story" title="Born from a love of our island">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <div className="space-y-4 text-lg leading-relaxed text-gray-700">
              <p>
                Founded by passionate travel enthusiasts, CEYLON HOLIDAY TRIP was born from a deep passion for sharing
                the incredible diversity and beauty of our island nation. With years of experience in sustainable
                tourism, we create authentic experiences that benefit both travelers and local communities.
              </p>
              <p>
                Our mission is to provide unforgettable journeys that respect local culture, protect the environment,
                and create meaningful connections between visitors and the warm-hearted people of Sri Lanka.
              </p>
              <p>
                From the ancient kingdoms of the Cultural Triangle to the pristine beaches of the south coast, from the
                misty tea plantations of the hill country to the wildlife-rich national parks, we showcase the very best
                of what Sri Lanka offers.
              </p>
            </div>
            <div className="flex justify-center">
              <img
                loading="lazy"
                decoding="async"
                src="/sl.png"
                alt="Illustrated map of Sri Lanka with temples, wildlife and landmarks"
                className="max-h-[340px] md:max-h-[520px] w-auto rounded-2xl object-contain shadow-xl"
              />
            </div>
          </div>
        </Section>

        <Section eyebrow="Our values" title="What drives us every day" tone="sand">
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#b45309] to-[#dc2626] text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
                <p className="mt-1 leading-relaxed text-gray-600">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          eyebrow="Meet our team"
          title="The people behind your journey"
          intro={<p>The passionate individuals dedicated to making your Sri Lankan journey unforgettable.</p>}
        >
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TEAM.map((member) => (
              <li key={member.name} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
                <div className="flex flex-1 flex-col items-center p-6 sm:p-8 text-center">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={member.photo}
                    alt={member.photoAlt}
                    className="h-28 w-28 rounded-full object-cover shadow-md ring-4 ring-amber-50"
                  />
                  <h3 className="mt-5 text-xl font-bold font-poppins text-gray-900">{member.name}</h3>
                  <p className="font-semibold text-[#b45309]">{member.role}</p>
                  {member.rated !== false && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex">
                        {RATING_STARS.map((star) => (
                          <Star key={star} className="h-4 w-4 fill-current text-amber-500" aria-hidden="true" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">5.0 Rating</span>
                    </div>
                  )}
                  <p className="mt-4 text-sm leading-relaxed text-gray-600">{member.bio}</p>
                  <ul className="mt-4 flex flex-wrap justify-center gap-2">
                    {member.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-amber-100 bg-[#faf6ef] px-3 py-1 text-sm font-medium text-gray-700">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-2 border-t border-gray-100 bg-[#faf6ef] px-6 py-4 text-sm text-gray-700 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-5">
                  {member.phone && (
                    <a href={member.phone.tel} className="inline-flex items-center justify-center gap-1.5 hover:text-[#b45309]">
                      <Phone className="h-4 w-4 text-[#b45309]" aria-hidden="true" />
                      {member.phone.display}
                    </a>
                  )}
                  <a href={`mailto:${EMAIL}`} className="inline-flex min-w-0 items-center justify-center gap-1.5 break-all hover:text-[#b45309]">
                    <Mail className="h-4 w-4 shrink-0 text-[#b45309]" aria-hidden="true" />
                    {EMAIL}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          tone="sand"
          eyebrow="Ready when you are"
          title="Let's plan your Sri Lanka trip"
          intro={<p>Browse our packages, or tell us what you have in mind and we'll design it with you.</p>}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/packages" className={BTN_PRIMARY}>View tour packages</Link>
            <Link to="/contact" className={BTN_OUTLINE}>Contact us</Link>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
