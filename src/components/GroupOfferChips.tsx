import { GROUP_DISCOUNTS } from "@/lib/pricing";

// Styled for the translucent price block on the package page hero (light text on a dark photo)
const GroupOfferChips = () => (
  <div className="mt-4 pt-3 border-t border-white/20">
    <p className="text-white/80 text-xs uppercase tracking-wider mb-2">
      Travel together and save
    </p>
    <ul className="flex flex-wrap gap-2">
      {GROUP_DISCOUNTS.map((offer) => (
        <li
          key={offer.id}
          className="flex items-center gap-2 rounded-full bg-white/20 border border-white/30 pl-2.5 pr-3 py-1.5"
        >
          <span aria-hidden="true" className="text-base leading-none">
            {offer.emoji}
          </span>
          <span className="text-xs leading-tight">
            <span className="block font-semibold">{offer.name}</span>
            <span className="block text-white/80">{offer.size}</span>
          </span>
          <span className="text-sm font-bold whitespace-nowrap">{offer.percent}% off</span>
        </li>
      ))}
    </ul>
    <p className="text-white/80 text-xs mt-2">Applied automatically when you book.</p>
  </div>
);

export default GroupOfferChips;
