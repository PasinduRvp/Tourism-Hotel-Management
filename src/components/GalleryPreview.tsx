import { useCallback, useState } from 'react';
import { Camera } from 'lucide-react';
import { Lightbox, Section } from './events/EventBlocks';
import HomeCard, { SeeAllLink } from './home/HomeCard';

const PHOTOS = [
  {
    src: '/gallery/pexels-13391116.webp',
    title: 'Sigiriya Rock Fortress',
    category: 'Culture',
    text: "King Kasyapa built his capital on top of a 200-metre column of rock in the 5th century, guarded by giant lion's paws at the final staircase.",
  },
  {
    src: '/gallery/pexels-13410061.webp',
    title: 'Elephant Safari',
    category: 'Wildlife',
    text: 'Sri Lanka holds the highest density of wild elephants in Asia. In Udawalawe and Minneriya they gather in herds around the reservoirs.',
  },
  {
    src: '/gallery/pexels-9771342.webp',
    title: 'Tea Plantations',
    category: 'Nature',
    text: "Above 1,200 metres the hills are carpeted in tea. Pluckers take only the top two leaves and a bud, and nearby factories turn the day's harvest into Ceylon tea.",
  },
  {
    src: '/gallery/pexels-29644514.webp',
    title: 'Mirissa Beach',
    category: 'Beaches',
    text: "A crescent of golden sand on the south coast that doubles as the island's whale-watching harbour.",
  },
  {
    src: '/gallery/pexels-14041994.webp',
    title: 'Temple of the Tooth',
    category: 'Culture',
    text: 'The Sri Dalada Maligawa in Kandy houses a tooth of the Buddha, honoured with drummers three times a day.',
  },
  {
    src: '/gallery/pexels-2597205.webp',
    title: 'Ayurvedic Yoga',
    category: 'Wellness',
    text: 'Ayurveda has been practised here for over two thousand years, pairing yoga and meditation with warm herbal oils.',
  },
];

const LIGHTBOX_PHOTOS = PHOTOS.map((p) => ({ src: p.src, alt: `${p.title}: ${p.text}` }));

const GalleryPreview = () => {
  const [open, setOpen] = useState<number | null>(null);
  const move = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + PHOTOS.length) % PHOTOS.length)),
    [],
  );
  const close = useCallback(() => setOpen(null), []);

  return (
    <Section
      eyebrow="Captured moments"
      title="A glimpse of what awaits you"
      intro={<p>Ancient cities, wildlife, tea country and golden beaches. Tap a photo to see it full size.</p>}
    >
      <div className="gallery-marquee relative -mx-4 sm:mx-0 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-white to-transparent sm:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-white to-transparent sm:block" />
        <div className="gallery-scroller overflow-x-auto snap-x snap-mandatory px-4 sm:px-0 pb-3 pt-1">
          {/* The list is rendered twice so the scroll can loop seamlessly; the
              copy is hidden from screen readers and keyboard focus. */}
          <ul className="gallery-track flex w-max gap-6">
            {[...PHOTOS, ...PHOTOS].map((photo, i) => {
              const copy = i >= PHOTOS.length;
              return (
                <li
                  key={`${photo.src}-${i}`}
                  className="w-72 sm:w-80 shrink-0 snap-start"
                  aria-hidden={copy || undefined}
                  {...(copy ? { inert: '' } : {})}
                >
                  <HomeCard
                    onOpen={() => setOpen(i % PHOTOS.length)}
                    image={photo.src}
                    imageAlt={photo.title}
                    meta={[{ icon: Camera, text: photo.category }]}
                    title={photo.title}
                    text={photo.text}
                    action="View photo"
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <SeeAllLink to="/gallery">See the full gallery</SeeAllLink>
      <style>{`
        /* Larger screens: a slow continuous scroll that pauses on hover or focus.
           Phones and reduced-motion users get a normal swipeable row instead. */
        @keyframes gallery-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-50% - 12px)); }
        }
        @media (min-width: 640px) and (prefers-reduced-motion: no-preference) {
          .gallery-scroller { overflow: hidden; }
          .gallery-track { animation: gallery-scroll 45s linear infinite; }
          .gallery-marquee:hover .gallery-track,
          .gallery-marquee:focus-within .gallery-track { animation-play-state: paused; }
        }
        @media (max-width: 639px), (prefers-reduced-motion: reduce) {
          .gallery-track li[aria-hidden="true"] { display: none; }
        }
      `}</style>
      {open !== null && <Lightbox photos={LIGHTBOX_PHOTOS} index={open} onClose={close} onMove={move} />}
    </Section>
  );
};

export default GalleryPreview;
