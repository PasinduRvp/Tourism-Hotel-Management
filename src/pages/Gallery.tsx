import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AutoRow from "../components/AutoRow";
import PageHero from "../components/shared-ui/PageHero";
import { Section } from "../components/events/EventBlocks";
import { useSeo } from "../hooks/use-seo";

type GalleryImage = {
  id: number;
  src: string;
  alt: string;
  category: string;
  featured: boolean;
  description: string;
};

const CATEGORIES = [
  { id: "all", label: "All Photos" },
  { id: "culture", label: "Culture" },
  { id: "nature", label: "Nature" },
  { id: "wildlife", label: "Wildlife" },
  { id: "beaches", label: "Beaches" },
  { id: "adventure", label: "Adventure" },
];

const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 1,
    src: "/gallery/pexels-13391116.webp",
    alt: "Sigiriya Rock Fortress",
    category: "culture",
    featured: true,
    description:
      "King Kasyapa built his capital on top of a 200-metre column of rock in the 5th century. The climb passes his frescoes of court women, a mirror-polished wall scrawled with 1,000-year-old graffiti, and giant lion's paws guarding the final staircase.",
  },
  {
    id: 2,
    src: "/gallery/elephant-family.webp",
    alt: "Elephant Safari",
    category: "wildlife",
    featured: true,
    description:
      "Sri Lanka holds the highest density of wild elephants in Asia. In Udawalawe and Minneriya they gather in herds of dozens around the reservoirs, and at the height of the dry season the Gathering can bring hundreds together in one place.",
  },
  {
    id: 3,
    src: "/gallery/pexels-9771342.webp",
    alt: "Tea Plantations",
    category: "nature",
    featured: false,
    description:
      "The hill country above 1,200 metres is carpeted in tea bushes clipped flat like green cushions. Pluckers take only the top two leaves and a bud, and the wood-fired factories nearby turn that day's harvest into Ceylon tea within hours.",
  },
  {
    id: 4,
    src: "/gallery/pexels-29644514.webp",
    alt: "Mirissa Beach",
    category: "beaches",
    featured: true,
    description:
      "A wide crescent of golden sand on the south coast, backed by palms and fringed by a reef. It doubles as the island's whale-watching harbour — the continental shelf drops away steeply just offshore, bringing blue whales within reach.",
  },
  {
    id: 5,
    src: "/gallery/pexels-14041994.webp",
    alt: "Temple of the Tooth",
    category: "culture",
    featured: false,
    description:
      "The Sri Dalada Maligawa in Kandy houses a tooth of the Buddha, the most venerated object in the country and once the emblem of the right to rule. Drummers and horn players sound the thevava ceremony three times a day.",
  },
  {
    id: 6,
    src: "/gallery/pexels-2597205.webp",
    alt: "Ayurvedic Yoga",
    category: "nature",
    featured: false,
    description:
      "Ayurveda has been practised on this island for well over two thousand years. Treatments pair yoga and meditation with warm herbal oils, steam baths scented with lemongrass, and diets built around the spices growing outside the door.",
  },
  {
    id: 7,
    src: "/gallery/pexels-2403209.webp",
    alt: "Nine Arch Bridge",
    category: "adventure",
    featured: false,
    description:
      "Built near Ella in 1921 from solid stone and cement without a gram of steel — wartime shortages meant there was none to be had. The 91-metre viaduct curves across a jungle gorge on nine great arches, and the blue train still rumbles over it daily.",
  },
  {
    id: 8,
    src: "/gallery/pexels-1365425.webp",
    alt: "Mountain Hiking",
    category: "adventure",
    featured: true,
    description:
      "The central highlands are made for walking — Ella Rock at dawn above a sea of cloud, the sheer drop at World's End in Horton Plains, or the all-night pilgrimage up Adam's Peak to catch sunrise from the summit.",
  },
  {
    id: 9,
    src: "/gallery/pexels-12781426.webp",
    alt: "Lotus Tower",
    category: "culture",
    featured: false,
    description:
      "The Lotus Tower rises 350 metres over Colombo, the tallest self-supported structure in South Asia. Its petals light up after dark and the observation deck gives the best view there is of the city and the coastline running away on either side.",
  },
  {
    id: 10,
    src: "/gallery/pexels-34037253.webp",
    alt: "Waterfall Adventure",
    category: "adventure",
    featured: false,
    description:
      "The wet hills feed hundreds of waterfalls, from the broad fan of Ravana Falls beside the road at Ella to the 263-metre drop at Bambarakanda. Most have plunge pools at the base, cold enough to be a genuine shock after the climb down.",
  },
  {
    id: 11,
    src: "/gallery/pexels-221387.webp",
    alt: "Sunset Beach",
    category: "beaches",
    featured: false,
    description:
      "The west coast gets the better sunsets, and beaches like Bentota and Negombo deliver them nightly — fishing boats in silhouette, the sky running through every shade of orange, and the sun dropping cleanly into the Indian Ocean.",
  },
  {
    id: 12,
    src: "/gallery/pexels-1645028.webp",
    alt: "Diving & Turtles",
    category: "wildlife",
    featured: true,
    description:
      "Five of the world's seven sea turtle species nest on these shores. Reefs at Hikkaduwa and Pigeon Island put green turtles, parrotfish and hard coral within snorkelling distance of the beach, with wreck dives further out.",
  },
  {
    id: 13,
    src: "/gallery/sambar-deer.webp",
    alt: "Sambar Deer, Horton Plains",
    category: "wildlife",
    featured: true,
    description:
      "Sambar graze the misty grassland of Horton Plains, more than 2,000 metres above sea level. Come early in the morning, when the light is soft and the deer are closest to the road.",
  },
  {
    id: 14,
    src: "/gallery/golden-beach.webp",
    alt: "Golden Beach from Above",
    category: "beaches",
    featured: true,
    description:
      "Seen from the air, palms line the golden sand and dark reef patches show through clear green water. The south coast is at its calmest from December to April.",
  },
  {
    id: 15,
    src: "/gallery/sigiriya-gardens.webp",
    alt: "Sigiriya Gardens",
    category: "culture",
    featured: false,
    description:
      "The path to the rock runs straight through royal water gardens laid out in the 5th century. Arrive early to walk them in the cool before the climb.",
  },
  {
    id: 16,
    src: "/gallery/sea-turtle.webp",
    alt: "Sea Turtle",
    category: "wildlife",
    featured: false,
    description:
      "Turtles feed on the shallow reefs along the south coast, sometimes only a few metres from the sand. Keep your distance, never touch them, and let them swim past.",
  },
  {
    id: 17,
    src: "/gallery/nine-arches-stone.webp",
    alt: "Below the Nine Arches",
    category: "adventure",
    featured: false,
    description:
      "From the valley floor near Ella, the stone arches tower over the garden plants and forest. The short walk down is worth it for this quieter view.",
  },
  {
    id: 18,
    src: "/gallery/galle-lighthouse.webp",
    alt: "Galle Lighthouse",
    category: "culture",
    featured: false,
    description:
      "The white lighthouse stands among palms on the ramparts of Galle Fort. Walk the old walls towards it in the evening, when the heat fades and the sea turns gold.",
  },
  {
    id: 19,
    src: "/gallery/horton-plains.webp",
    alt: "Horton Plains",
    category: "nature",
    featured: false,
    description:
      "Streams wind through open grassland and wind-bent trees on this high plateau. The loop walk passes Baker's Falls and the great drop at World's End.",
  },
  {
    id: 20,
    src: "/gallery/palm-swing.webp",
    alt: "Palm Swing at Sunset",
    category: "beaches",
    featured: false,
    description:
      "Rope swings hang from leaning palms along the beaches near Unawatuna. At sunset they are the most photographed spot on the sand.",
  },
  {
    id: 21,
    src: "/gallery/sri-pada-sunrise.webp",
    alt: "Adam's Peak",
    category: "nature",
    featured: false,
    description:
      "Sri Pada rises like a pyramid above the tea country. Pilgrims of several faiths climb thousands of steps through the night to reach the top for sunrise.",
  },
  {
    id: 22,
    src: "/gallery/whale-watching.webp",
    alt: "Whale Watching",
    category: "wildlife",
    featured: false,
    description:
      "Boats leave Mirissa early to look for whales offshore. When one dives, its tail lifts clear of the water for a few seconds and then it is gone.",
  },
  {
    id: 23,
    src: "/gallery/galle-fort-above.webp",
    alt: "Galle Fort from Above",
    category: "culture",
    featured: false,
    description:
      "The lighthouse, the ramparts and the red-roofed old town sit together on a small headland. The whole fort is easy to explore on foot in an afternoon.",
  },
  {
    id: 24,
    src: "/gallery/ella-gap.webp",
    alt: "Ella Gap",
    category: "adventure",
    featured: false,
    description:
      "The hills open up at Ella, with a long view down the valley to the plains. Little Adam's Peak and Ella Rock are both walks you can finish before lunch.",
  },
  {
    id: 25,
    src: "/gallery/tangalle-coast.webp",
    alt: "Tangalle Coast",
    category: "beaches",
    featured: false,
    description:
      "Rocky points and small sandy coves line the shore around Tangalle. It is quieter than the beaches further west, with room to have a stretch to yourself.",
  },
  {
    id: 26,
    src: "/gallery/hummanaya-blowhole.webp",
    alt: "Hummanaya Blowhole",
    category: "nature",
    featured: false,
    description:
      "Waves push into a gap in the cliffs and burst high into the air. The blowhole is strongest when the sea is rough, and you can watch safely from behind the railings.",
  },
  {
    id: 27,
    src: "/gallery/hill-sunrise.webp",
    alt: "Sunrise in the Hills",
    category: "adventure",
    featured: false,
    description:
      "Start in the dark, reach the ridge at first light, and watch the hills appear one behind another. Bring a jacket, because the hill country is cold before sunrise.",
  },
  {
    id: 28,
    src: "/gallery/adisham.webp",
    alt: "Adisham Bungalow",
    category: "culture",
    featured: false,
    description:
      "This stone country house near Haputale was built in the 1930s in an English style. It is now a monastery with rose gardens, and the monks sell home-made jams.",
  },
  {
    id: 29,
    src: "/gallery/ella-mist.webp",
    alt: "Misty Highlands",
    category: "nature",
    featured: false,
    description:
      "Cloud drifts across the forested slopes of the hill country for much of the year. The view can vanish and return within minutes.",
  },
  {
    id: 30,
    src: "/gallery/purple-sunset.webp",
    alt: "Purple Sunset",
    category: "beaches",
    featured: false,
    description:
      "Some evenings the whole sky turns pink and violet before the sun drops into the sea. Find a palm to sit under and stay until the colour fades.",
  },
];

const FEATURED = GALLERY_IMAGES.filter((image) => image.featured);

const Lightbox = ({
  images,
  index,
  onClose,
  onMove,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onMove: (delta: number) => void;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const image = images[index];

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onMove]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo: ${image.alt}`}
      className="fixed inset-0 z-[60] flex flex-col bg-black/95 text-white"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) onMove(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between p-4">
        <span className="text-sm text-white/80">
          {index + 1} / {images.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="rounded-full p-2 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4">
        <img src={image.src} alt={image.alt} className="max-h-full max-w-full rounded-lg object-contain" />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onMove(-1)}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-6 rounded-full bg-white/10 p-3 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => onMove(1)}
              aria-label="Next photo"
              className="absolute right-2 sm:right-6 rounded-full bg-white/10 p-3 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <div className="mx-auto w-full max-w-2xl px-4 pb-6 pt-4 text-center">
        <p className="text-lg font-semibold font-poppins">{image.alt}</p>
        <p className="text-xs uppercase tracking-wider text-amber-200">{image.category}</p>
        <p className="mt-2 max-h-28 overflow-y-auto text-sm leading-relaxed text-white/85">{image.description}</p>
      </div>
    </div>
  );
};

const Gallery = () => {
  useSeo({
    title: "Sri Lanka Tour Photo Gallery | Ceylon Holiday Trip",
    description:
      "Photographs from our tours across Sri Lanka: ancient cities and temples, hill country tea estates, wildlife safaris and the southern coast.",
    path: "/gallery",
  });

  const [selectedCategory, setSelectedCategory] = useState("all");
  // Which list the open lightbox is paging through, and where in it
  const [viewer, setViewer] = useState<{ list: GalleryImage[]; index: number } | null>(null);

  const filteredImages = useMemo(
    () => GALLERY_IMAGES.filter((image) => selectedCategory === "all" || image.category === selectedCategory),
    [selectedCategory],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: GALLERY_IMAGES.length };
    GALLERY_IMAGES.forEach((image) => {
      map[image.category] = (map[image.category] ?? 0) + 1;
    });
    return map;
  }, []);

  const close = useCallback(() => setViewer(null), []);
  const move = useCallback(
    (delta: number) =>
      setViewer((v) => (v ? { ...v, index: (v.index + delta + v.list.length) % v.list.length } : v)),
    [],
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main id="main">
        <PageHero
          eyebrow="Gallery"
          title="Sri Lanka in pictures"
          image={{ src: "/gallery/pexels-9771342.webp", alt: "Tea plantations in the Sri Lankan hill country" }}
          intro={
            <p>
              Explore the breathtaking beauty of Sri Lanka through our curated collection of stunning photographs from
              across the island.
            </p>
          }
        />

        <Section eyebrow="Featured moments" title="Highlights from the island" tone="sand">
          <AutoRow
            count={FEATURED.length}
            label="Featured photos"
            itemClass="w-72 sm:w-96"
            fade="from-[#faf6ef]"
            paused={viewer !== null}
            render={(i, isCopy) => {
              const image = FEATURED[i];
              return (
                <button
                  type="button"
                  tabIndex={isCopy ? -1 : undefined}
                  onClick={() => setViewer({ list: FEATURED, index: i })}
                  aria-label={`Open photo: ${image.alt}`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2"
                >
                  <img
                    src={image.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12 text-left text-white">
                    <span className="block font-semibold font-poppins">{image.alt}</span>
                    <span className="block text-xs uppercase tracking-wider text-amber-200">{image.category}</span>
                  </span>
                </button>
              );
            }}
          />
        </Section>

        <Section eyebrow="All photos" title="Browse by theme">
          <div
            role="group"
            aria-label="Filter photos by theme"
            className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2 ${
                    active ? "bg-gray-900 text-white" : "border border-gray-200 bg-white text-gray-700 hover:border-gray-400"
                  }`}
                >
                  {category.label}
                  <span className={`ml-1.5 ${active ? "text-white/70" : "text-gray-400"}`}>{counts[category.id] ?? 0}</span>
                </button>
              );
            })}
          </div>

          {filteredImages.length > 0 ? (
            <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
              {filteredImages.map((image, i) => (
                <li key={image.id} className="mb-3 break-inside-avoid sm:mb-4">
                  <button
                    type="button"
                    onClick={() => setViewer({ list: filteredImages, index: i })}
                    aria-label={`Open photo: ${image.alt}`}
                    className="group relative block w-full overflow-hidden rounded-2xl bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2"
                  >
                    <img
                      src={image.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 text-left text-white sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100">
                      <span className="block text-sm font-semibold leading-snug">{image.alt}</span>
                    </span>
                    <span className="absolute right-2 top-2 hidden rounded-full bg-white/90 p-1.5 text-gray-900 opacity-0 transition-opacity group-hover:opacity-100 sm:block">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-16 text-center">
              <p className="mb-6 text-lg text-gray-600">No photos in this theme yet.</p>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="rounded-xl border-2 border-[#b45309] px-6 py-3 font-semibold text-[#b45309] hover:bg-amber-50"
              >
                Show all photos
              </button>
            </div>
          )}
        </Section>
      </main>

      <Footer />

      {viewer && <Lightbox images={viewer.list} index={viewer.index} onClose={close} onMove={move} />}
    </div>
  );
};

export default Gallery;
