import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  image?: { src: string; alt: string };
  children?: ReactNode;
};

// Page header used across the site: photo version for top-level pages,
// plain sand version when no suitable photo exists.
const PageHero = ({ eyebrow, title, intro, image, children }: Props) =>
  image ? (
    <section className="relative flex min-h-[420px] sm:min-h-[480px] items-end overflow-hidden">
      <img src={image.src} alt={image.alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
      <div className="relative container mx-auto max-w-6xl px-4 pt-32 pb-12 sm:pb-16 text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-200">{eyebrow}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold font-poppins leading-[1.08] max-w-3xl">{title}</h1>
        {intro && <div className="mt-4 text-lg sm:text-xl text-white/90 max-w-2xl leading-relaxed">{intro}</div>}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  ) : (
    <section className="bg-[#faf6ef] pt-32 pb-12 sm:pb-16">
      <div className="container mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b45309]">{eyebrow}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold font-poppins text-gray-900 leading-[1.08] max-w-3xl">{title}</h1>
        {intro && <div className="mt-4 text-lg sm:text-xl text-gray-700 max-w-2xl leading-relaxed">{intro}</div>}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );

export default PageHero;
