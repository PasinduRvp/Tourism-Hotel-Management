import { useEffect } from "react";
import { trackPageView } from "@/lib/analytics";

const SITE = "https://www.ceylonholidaytrip.com";

type SeoOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  jsonLd?: Record<string, unknown>;
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useSeo({ title, description, path, image, jsonLd }: SeoOptions) {
  const serialisedLd = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const url = `${SITE}${path}`;
    const imageUrl = `${SITE}${image ?? "/og-image.jpg"}`;

    document.title = title;
    trackPageView();
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", imageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    if (!serialisedLd) return;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = serialisedLd;
    document.head.appendChild(script);
    return () => script.remove();
  }, [title, description, path, image, serialisedLd]);
}
