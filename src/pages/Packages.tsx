import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Star, Users } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Money from '../components/currency/Money';
import PageHero from '../components/shared-ui/PageHero';
import { BTN_OUTLINE, BTN_PRIMARY } from '../components/shared-ui/styles';
import { Section } from '../components/events/EventBlocks';
import { useSeo } from '../hooks/use-seo';
import { PRICE_GROUPS } from '../lib/pricing';

const PACKAGES = [
  {
    id: '7-days',
    title: '7-Days Cultural Tour',
    duration: '7 Days',
    days: 7,
    description: 'Explore ancient kingdoms, sacred temples, and colonial heritage in this week-long cultural immersion.',
    highlights: ['Sigiriya Rock Fortress', 'Kandy Temple', 'Galle Fort'],
    image: '/sevendaypack.webp',
    category: 'cultural',
    rating: 5,
    travelers: 'Any group size',
    featured: true,
  },
  {
    id: '14-days',
    title: '14-Days Complete Experience',
    duration: '14 Days',
    days: 14,
    description: 'The ultimate Sri Lankan experience covering cultural sites, wildlife, beaches, and hill country.',
    highlights: ['Yala Safari', 'Tea Plantations', 'Beach Relaxation'],
    image: '/forteendaypack.webp',
    category: 'comprehensive',
    rating: 5,
    travelers: 'Any group size',
    featured: true,
  },
  {
    id: '21-days',
    title: '21-Days Deep Exploration',
    duration: '21 Days',
    days: 21,
    description: 'Deep dive into Sri Lankan culture, nature, and adventure with our most comprehensive tour.',
    highlights: ['Off-the-beaten-path', 'Local Communities', 'Hidden Gems'],
    image: '/twentyfirstdaypack.webp',
    category: 'adventure',
    rating: 5.0,
    travelers: 'Any group size',
    featured: true,
  },
  {
    id: 'customize',
    title: 'Design Your Dream Package',
    duration: 'Flexible',
    days: null,
    description: 'Create your perfect Sri Lankan adventure with our expert travel consultants.',
    highlights: ['Personalized Itinerary', 'Custom Activities', 'Flexible Duration'],
    image: '/CHT_LOGO.png',
    category: 'custom',
    rating: 5.0,
    travelers: 'Any group size',
    featured: false,
  },
];

// Single source of truth for where a package card / its button leads
const packageRoute = (id: string) => (id === 'customize' ? '/customize-package' : `/packages/${id}`);

const Packages = () => {
  const navigate = useNavigate();

  useSeo({
    title: 'Sri Lanka Tour Packages | 7, 14 & 21 Day Itineraries',
    description:
      'Compare our 7, 14 and 21 day Sri Lanka tour packages. Private driver-guide, hand-picked hotels and flexible itineraries across the Cultural Triangle, hill country and south coast.',
    path: '/packages',
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main id="main">
        <PageHero
          eyebrow="Tour packages"
          title="Find your Sri Lanka journey"
          image={{ src: '/b.webp', alt: 'Aerial view of surf on a rocky Sri Lankan beach' }}
          intro={
            <p>
              Curated journeys through the pearl of the Indian Ocean. From ancient cities to pristine beaches,
              discover your perfect adventure.
            </p>
          }
        />

        <Section
          eyebrow="Compare packages"
          title="Choose the trip length that suits you"
          intro={<p>Every package includes a private vehicle and your choice of hotel type. Totals update in the booking form.</p>}
        >
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PACKAGES.map((pkg) => {
              const isCustom = pkg.id === 'customize';
              return (
                <li
                  key={pkg.id}
                  onClick={() => navigate(packageRoute(pkg.id))}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`relative h-56 sm:h-64 overflow-hidden ${isCustom ? 'bg-[#faf6ef]' : 'bg-amber-100'}`}>
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                        isCustom ? 'object-contain p-8' : 'object-cover'
                      }`}
                    />
                    {!isCustom && <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />}

                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-gray-900 shadow">
                        <Clock className="h-4 w-4 text-[#b45309]" />
                        {pkg.duration}
                      </span>
                      {pkg.featured && (
                        <span className="rounded-full bg-gradient-to-r from-[#b45309] to-[#dc2626] px-3 py-1.5 text-sm font-semibold text-white shadow">
                          Featured
                        </span>
                      )}
                    </div>

                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-gray-900 shadow">
                      <Star className="h-4 w-4 fill-current text-amber-500" />
                      {pkg.rating}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl sm:text-2xl font-bold font-poppins text-gray-900 group-hover:text-[#b45309] transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-gray-600 leading-relaxed">{pkg.description}</p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="rounded-full bg-[#faf6ef] px-3 py-1 text-sm text-gray-700 border border-amber-100">
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-gray-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-[#b45309]" />
                        {pkg.travelers}
                      </span>
                      <span className="inline-flex items-center gap-1.5 capitalize">
                        <MapPin className="h-4 w-4 text-[#b45309]" />
                        {pkg.category}
                      </span>
                    </div>

                    <div className="mt-6 border-t border-gray-100 pt-5 flex flex-1 flex-col">
                      {pkg.days ? (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                            {PRICE_GROUPS.map((group) => (
                              <div key={group.title} className="space-y-2">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{group.title}</p>
                                {group.tiers.map((tier) => (
                                  <div key={tier.label} className="flex items-center justify-between gap-3">
                                    <span className="flex items-center gap-1.5 text-sm text-gray-700">
                                      <span aria-hidden="true">{tier.emoji}</span>
                                      {tier.label}
                                    </span>
                                    <span className="text-right text-base font-bold text-gray-900">
                                      <Money usd={tier.rate * pkg.days} />
                                    </span>
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                          <p className="mt-3 text-xs text-gray-600">
                            Totals for {pkg.days} days. Your trip price is one vehicle plus one hotel type.
                          </p>
                        </>
                      ) : (
                        <div>
                          <p className="text-2xl font-bold font-poppins text-gray-900">Custom quote</p>
                          <p className="mt-1 text-sm text-gray-600">Tailored to your needs</p>
                        </div>
                      )}

                      <Link
                        to={packageRoute(pkg.id)}
                        onClick={(e) => e.stopPropagation()}
                        className={`${BTN_PRIMARY} mt-6 w-full`}
                      >
                        {isCustom ? 'Design Trip' : 'View Details'}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section
          tone="sand"
          eyebrow="Need something different?"
          title="Build a trip around you"
          intro={<p>Choose your own destinations, activities and dates, and we'll plan the route.</p>}
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/customize-package" className={BTN_PRIMARY}>Customize your trip</Link>
            <Link to="/contact" className={BTN_OUTLINE}>Talk to us</Link>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default Packages;
