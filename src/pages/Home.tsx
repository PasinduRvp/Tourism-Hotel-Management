import Header from '../components/Header';
import Hero from '../components/Hero';
import PackagesPreview from '../components/PackagesPreview';
import GalleryPreview from '../components/GalleryPreview';
import Footer from '../components/Footer';
import { useSeo } from '../hooks/use-seo';
import { EventsTeaser, HomeFaq, WhyTravelWithUs } from '../components/home/HomeSections';
import ReviewsCarousel from '../components/home/ReviewsCarousel';

const AGENCY_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: 'Ceylon Holiday Trip',
  url: 'https://www.ceylonholidaytrip.com',
  logo: 'https://www.ceylonholidaytrip.com/CHT_LOGO.png',
  image: 'https://www.ceylonholidaytrip.com/og-image.jpg',
  description:
    'Sri Lanka tour operator offering tailor-made private holidays with a dedicated driver-guide, covering the Cultural Triangle, hill country, wildlife parks and southern beaches.',
  telephone: '+447460511586',
  email: 'ceylonholidaytrip@gmail.com',
  areaServed: {
    '@type': 'Country',
    name: 'Sri Lanka',
  },
};

const Home = () => {
  useSeo({
    title: 'Ceylon Holiday Trip | Sri Lanka Tour Packages & Custom Holidays',
    description:
      'Tailor-made Sri Lanka tour packages with a private driver-guide. 7, 14 and 21 day itineraries covering the Cultural Triangle, hill country tea estates and southern beaches.',
    path: '/',
    jsonLd: AGENCY_SCHEMA,
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main id="main">
        <Hero />
        <PackagesPreview />
        <WhyTravelWithUs />
        <EventsTeaser />
        <ReviewsCarousel />
        <GalleryPreview />
        <HomeFaq />
      </main>
      <Footer />
    </div>
  );
};

export default Home;