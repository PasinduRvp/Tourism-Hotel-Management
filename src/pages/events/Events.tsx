import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSeo } from '@/hooks/use-seo';
import { EVENTS, lowestPrice } from '@/lib/events';
import Money from '@/components/currency/Money';

const Events = () => {
  useSeo({
    title: 'Events | Yoga Retreats & Adventures in Sri Lanka | Ceylon Holiday Trip',
    description:
      'Yoga retreats, Ayurveda treatments, Belihuloya hiking, camping and kayaking, plus snorkelling, whale watching, surfing and safaris on the south coast of Sri Lanka.',
    path: '/events',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <Header />
      <main id="main">
        <section className="pt-32 pb-10 text-center container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold font-poppins bg-gradient-to-r from-[#b45309] to-[#dc2626] bg-clip-text text-transparent pb-2">
            Events
          </h1>
          <p className="text-xl text-gray-700 mt-4 max-w-2xl mx-auto">
            Yoga, Ayurveda, mountain adventures and days by the sea, run with trusted local partners. Tell us your
            dates and we'll arrange the rest.
          </p>
        </section>

        <section className="container mx-auto px-4 pb-20">
          <ul className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
            {EVENTS.map((event) => {
              const from = lowestPrice(event);
              return (
                <li key={event.slug} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]">
                  <Link
                    to={event.path}
                    className="group h-full flex flex-col bg-white rounded-2xl border border-amber-200 shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={event.image} alt={event.imageAlt} loading="lazy" decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-900 flex items-center gap-1">
                        <CalendarDays className="w-3.5 h-3.5 text-[#b45309]" /> Dates on request
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="text-xl font-bold text-gray-900 group-hover:text-[#dc2626] transition-colors">{event.title}</h2>
                      <p className="text-gray-700 mt-2">{event.tagline}</p>
                      <ul className="mt-4 space-y-1.5 text-sm text-gray-600">
                        <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#b45309]" />{event.duration}</li>
                        <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#b45309]" />{event.location}</li>
                      </ul>
                      {event.ledBy && <p className="mt-3 text-sm text-gray-600">Led by {event.ledBy}</p>}
                      <div className="mt-auto pt-5 flex items-center justify-between border-t border-amber-100">
                        <span className="font-semibold text-gray-900">
                          {from === null ? 'Price on request' : <>From <span className="text-[#b45309] text-lg"><Money usd={from} /></span> per person</>}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#b45309]">
                          View details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Events;
