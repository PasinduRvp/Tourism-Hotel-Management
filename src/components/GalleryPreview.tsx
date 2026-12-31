import { useCallback, useState } from 'react';
import { Camera } from 'lucide-react';
import AutoRow from './AutoRow';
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
    src: '/gallery/elephant-family.webp',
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
      <AutoRow
        count={PHOTOS.length}
        label="Photos of Sri Lanka"
        itemClass="w-72 sm:w-80"
        fade="from-white"
        paused={open !== null}
        render={(i, isCopy) => {
          const photo = PHOTOS[i];
          return (
            <HomeCard
              tabIndex={isCopy ? -1 : undefined}
              onOpen={() => setOpen(i)}
              image={photo.src}
              imageAlt={photo.title}
              meta={[{ icon: Camera, text: photo.category }]}
              title={photo.title}
              text={photo.text}
              action="View photo"
            />
          );
        }}
      />
      <SeeAllLink to="/gallery">See the full gallery</SeeAllLink>
      {open !== null && <Lightbox photos={LIGHTBOX_PHOTOS} index={open} onClose={close} onMove={move} />}
    </Section>
  );
};

export default GalleryPreview;
