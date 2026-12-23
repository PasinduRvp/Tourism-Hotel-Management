import { Link } from 'react-router-dom';
import { MessageSquareHeart, Quote } from 'lucide-react';
import { Section } from '@/components/events/EventBlocks';
import { GOOGLE_REVIEW_URL, REAL_REVIEWS, SAMPLE_REVIEWS, type Review } from '@/lib/reviews';
import { StarRow } from './HomeSections';

const initials = (name: string) =>
  name.split(/[\s&]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

const ReviewCard = ({ review }: { review: Review }) => (
  <figure className="relative flex h-full w-[300px] sm:w-[360px] shrink-0 flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
    <Quote className="h-7 w-7 text-amber-300" aria-hidden="true" />
    {review.rating ? (
      <StarRow rating={review.rating} />
    ) : (
      review.source && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#b45309]">via {review.source}</p>
    )}
    <blockquote className="mt-3 flex-1 text-gray-700 leading-relaxed">“{review.text}”</blockquote>
    <figcaption className="mt-5 flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#b45309] to-[#dc2626] text-sm font-bold text-white" aria-hidden="true">
        {initials(review.name)}
      </span>
      <span>
        <span className="block font-semibold text-gray-900">{review.name}</span>
        <span className="block text-sm text-gray-500">{[review.country, review.trip].filter(Boolean).join(' · ')}</span>
      </span>
    </figcaption>
  </figure>
);

const ReviewInvite = () => {
  const external = Boolean(GOOGLE_REVIEW_URL);
  const button =
    'inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#b45309] to-[#dc2626] px-6 py-3.5 font-semibold text-white shadow-lg hover:scale-[1.02] transition-transform';
  return (
    <div className="flex flex-col items-start gap-6 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#b45309] shadow-sm">
          <MessageSquareHeart className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Travelled with us? We'd love your review</h3>
          <p className="mt-1 text-gray-600">Your experience helps other travellers plan their Sri Lanka trip.</p>
        </div>
      </div>
      {external ? (
        <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className={button}>Review us on Google</a>
      ) : (
        <Link to="/contact" className={button}>Share your experience</Link>
      )}
    </div>
  );
};

const ReviewsCarousel = () => {
  const real = REAL_REVIEWS.length > 0;
  // Samples exist only to preview the layout locally; they never reach the live site
  const reviews = real ? REAL_REVIEWS : import.meta.env.DEV ? SAMPLE_REVIEWS : [];
  const sample = !real;

  return (
    <Section eyebrow="Reviews" title="What our travellers say" tone="sand">
      {reviews.length === 0 ? (
        <ReviewInvite />
      ) : reviews.length < 3 ? (
        // One or two reviews would look odd repeating in a loop, so they sit still
        <ul className="flex flex-wrap gap-5">
          {reviews.map((r) => (
            <li key={r.name}><ReviewCard review={r} /></li>
          ))}
        </ul>
      ) : (
        <>
        <div className="reviews-marquee group relative -mx-4 sm:mx-0 overflow-hidden" aria-label="Customer reviews">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-16 bg-gradient-to-r from-[#faf6ef] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-16 bg-gradient-to-l from-[#faf6ef] to-transparent" />
          <div className="reviews-scroller overflow-x-auto snap-x snap-mandatory px-4 sm:px-0 pb-2">
            <ul className="reviews-track flex w-max gap-5">
              {[...reviews, ...reviews].map((r, i) => (
                <li
                  key={`${r.name}-${i}`}
                  className="snap-start"
                  aria-hidden={i >= reviews.length ? true : undefined}
                >
                  <ReviewCard review={r} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        {sample && (
          <p className="mt-4 text-sm text-gray-500">
            Sample reviews are shown only while developing and never appear on the live site.
          </p>
        )}
        </>
      )}
      <style>{`
        /* A slow, continuous scroll on every screen size. It pauses on hover,
           keyboard focus, or while a finger is on it (touch). Visitors who ask
           their device for reduced motion get a normal swipeable row instead. */
        @keyframes reviews-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-50% - 10px)); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .reviews-scroller { overflow: hidden; }
          .reviews-track { animation: reviews-scroll 40s linear infinite; }
          .reviews-marquee:hover .reviews-track,
          .reviews-marquee:focus-within .reviews-track,
          .reviews-marquee:active .reviews-track { animation-play-state: paused; }
        }
        @media (prefers-reduced-motion: reduce) {
          .reviews-track li[aria-hidden="true"] { display: none; }
        }
      `}</style>
    </Section>
  );
};

export default ReviewsCarousel;
