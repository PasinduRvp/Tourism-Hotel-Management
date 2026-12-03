import { useEffect, useRef, useState } from "react";

// Keeps the sticky mobile CTA hidden while the in-page button is on screen,
// so only one call-to-action is ever visible at a time.
export function useStickyCta<T extends HTMLElement>() {
  const anchorRef = useRef<T>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { anchorRef, showSticky };
}
