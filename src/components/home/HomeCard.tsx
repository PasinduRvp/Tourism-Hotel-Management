import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';

// One card design for every homepage section (packages, events, gallery), so
// the page reads as a single consistent layout.

type Meta = { icon: LucideIcon; text: string };

type Props = {
  image: string;
  imageAlt: string;
  title: string;
  eyebrow?: string;
  badge?: string;
  meta?: Meta[];
  text?: string;
  price?: ReactNode;
  action?: string;
  tabIndex?: number;
} & ({ to: string; onOpen?: never } | { onOpen: () => void; to?: never });

const cardClass =
  'group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2';

const HomeCard = ({ image, imageAlt, title, eyebrow, badge, meta, text, price, action = 'View details', tabIndex, ...target }: Props) => {
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden bg-amber-100">
        <img
          src={image} alt={imageAlt} loading="lazy" decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#b45309] shadow-sm">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {meta && meta.length > 0 && (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-wider text-[#b45309]">
            {meta.map(({ icon: Icon, text: t }) => (
              <span key={t} className="inline-flex items-center gap-1">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />{t}
              </span>
            ))}
          </p>
        )}
        {eyebrow && <p className="mt-2 text-sm text-gray-500">{eyebrow}</p>}
        <h3 className="mt-1.5 text-xl font-bold font-poppins text-gray-900 leading-snug">{title}</h3>
        {text && <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">{text}</p>}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <span className="text-sm text-gray-700">{price}</span>
          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#b45309]">
            {action}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </div>
    </>
  );

  return 'to' in target && target.to ? (
    <Link to={target.to} tabIndex={tabIndex} className={cardClass}>{body}</Link>
  ) : (
    <button type="button" tabIndex={tabIndex} onClick={target.onOpen} className={cardClass}>{body}</button>
  );
};

export const SeeAllLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <div className="mt-10">
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#b45309] to-[#dc2626] px-6 py-3.5 font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2"
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  </div>
);

export default HomeCard;
