import { Clock, Sparkles } from 'lucide-react';
import { Section } from './events/EventBlocks';
import HomeCard, { SeeAllLink } from './home/HomeCard';
import Money from './currency/Money';
import { HOTEL_TIERS, VEHICLE_TIERS } from '../lib/pricing';

const cheapestVehicle = Math.min(...VEHICLE_TIERS.map((t) => t.rate));
const cheapestHotel = Math.min(...HOTEL_TIERS.map((t) => t.rate));

const PACKAGES = [
  {
    to: '/packages/7-days',
    title: '7-Day Cultural Triangle',
    subtitle: 'Ancient kingdoms, sacred temples & colonial heritage',
    duration: '7 days',
    days: 7,
    image: '/sevendaypack.webp',
    badge: 'Most popular',
  },
  {
    to: '/packages/14-days',
    title: '14-Day Complete Sri Lanka',
    subtitle: 'Wildlife, beaches, hill country & cultural wonders',
    duration: '14 days',
    days: 14,
    image: '/forteendaypack.webp',
    badge: 'Best value',
  },
  {
    to: '/packages/21-days',
    title: '21-Day Deep Exploration',
    subtitle: 'Off-the-beaten-path gems & authentic local life',
    duration: '21 days',
    days: 21,
    image: '/twentyfirstdaypack.webp',
    badge: 'Premium',
  },
  {
    to: '/customize-package',
    title: 'Build Your Own Trip',
    subtitle: 'An itinerary planned around your dates, budget and interests',
    duration: 'Any length',
    days: null,
    image: '/logoic.jpg',
    badge: 'Tailor-made',
  },
];

const PackagesPreview = () => (
  <Section
    id="packages"
    eyebrow="Tour packages"
    title="Choose your adventure"
    intro={<p>Private tours with your own vehicle and driver-guide. Pick a vehicle and a hotel type, and that's your price.</p>}
  >
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {PACKAGES.map((pkg) => (
        <li key={pkg.to}>
          <HomeCard
            to={pkg.to}
            image={pkg.image}
            imageAlt={pkg.title}
            badge={pkg.badge}
            meta={[{ icon: pkg.days ? Clock : Sparkles, text: pkg.duration }]}
            title={pkg.title}
            text={pkg.subtitle}
            action={pkg.days ? 'View details' : 'Plan my trip'}
            price={
              pkg.days ? (
                <>
                  <span className="block">Vehicle from <strong className="text-gray-900"><Money usd={cheapestVehicle * pkg.days} /></strong></span>
                  <span className="block">Hotels from <strong className="text-gray-900"><Money usd={cheapestHotel * pkg.days} /></strong></span>
                </>
              ) : (
                <strong className="text-gray-900">Custom quote</strong>
              )
            }
          />
        </li>
      ))}
    </ul>
    <SeeAllLink to="/packages">See all package details</SeeAllLink>
  </Section>
);

export default PackagesPreview;
