import React, { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// Static, so it lives outside the component rather than being rebuilt each render
const DESTINATIONS = [
  { id: "beach", image: "/b.webp" },
  { id: "coast", image: "/bb.webp" },
  { id: "hills", image: "/bbb.webp" },
  { id: "temple", image: "/aaaaa.webp" },
];

/**
 * Fixed particle layout. Previously generated with Math.random() during
 * render, which reshuffled every particle on each re-render; these values are
 * purely decorative so a fixed table is both cheaper and stable.
 */
const PARTICLES = [
  { id: "p1", left: 4, top: 12, delay: 0.3, duration: 7.2 },
  { id: "p2", left: 11, top: 64, delay: 2.6, duration: 11.4 },
  { id: "p3", left: 17, top: 33, delay: 1.1, duration: 8.9 },
  { id: "p4", left: 24, top: 85, delay: 3.8, duration: 13.1 },
  { id: "p5", left: 30, top: 21, delay: 0.7, duration: 6.4 },
  { id: "p6", left: 36, top: 71, delay: 4.4, duration: 12.7 },
  { id: "p7", left: 42, top: 46, delay: 1.9, duration: 9.6 },
  { id: "p8", left: 48, top: 8, delay: 2.2, duration: 10.3 },
  { id: "p9", left: 54, top: 90, delay: 0.1, duration: 5.8 },
  { id: "p10", left: 59, top: 38, delay: 3.3, duration: 14.2 },
  { id: "p11", left: 64, top: 76, delay: 1.5, duration: 7.9 },
  { id: "p12", left: 69, top: 17, delay: 4.9, duration: 11.8 },
  { id: "p13", left: 74, top: 55, delay: 2.9, duration: 6.1 },
  { id: "p14", left: 79, top: 29, delay: 0.5, duration: 13.6 },
  { id: "p15", left: 83, top: 82, delay: 3.6, duration: 8.3 },
  { id: "p16", left: 87, top: 43, delay: 1.3, duration: 10.9 },
  { id: "p17", left: 91, top: 68, delay: 4.1, duration: 5.2 },
  { id: "p18", left: 94, top: 25, delay: 2.4, duration: 12.4 },
  { id: "p19", left: 97, top: 58, delay: 0.9, duration: 9.1 },
  { id: "p20", left: 8, top: 94, delay: 3.1, duration: 14.7 },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  const [currentDestination, setCurrentDestination] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(prefersReducedMotion);

  // Parallax is written straight to the element inside one animation frame.
  // Keeping pointer and scroll positions in refs (not state) means moving the
  // mouse no longer re-renders the whole hero.
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const pointer = { x: 0, y: 0 };
    let frame = 0;

    const paint = () => {
      frame = 0;
      const el = heroRef.current;
      if (!el) return;
      const scrolled = window.scrollY;
      el.style.transform = `translate3d(${pointer.x * 0.5}px, ${
        pointer.y * 0.5 + scrolled * 0.4
      }px, 0) scale(${1.1 + scrolled * 0.0002})`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 20 - 10;
      pointer.y = (e.clientY / window.innerHeight) * 20 - 10;
      schedule();
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Fetch the upcoming slide ahead of time so the swap never shows a blank frame
  useEffect(() => {
    const next = DESTINATIONS[(currentDestination + 1) % DESTINATIONS.length];
    const img = new Image();
    img.src = next.image;
  }, [currentDestination]);

  // Runs at the end of the fade-out, swapping in the next slide
  const advanceSlide = useCallback(() => {
    setCurrentDestination((prev) => (prev + 1) % DESTINATIONS.length);
    setIsTransitioning(false);
  }, []);

  // Auto-slide effect
  useEffect(() => {
    if (isPaused) return;

    let fadeTimeout: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      fadeTimeout = setTimeout(advanceSlide, 500);
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(fadeTimeout);
      setIsTransitioning(false);
    };
  }, [advanceSlide, isPaused]);

  const goToDestination = (index: number) => {
    if (index !== currentDestination) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentDestination(index);
        setIsTransitioning(false);
      }, 500);
    }
  };

  const currentDest = DESTINATIONS[currentDestination];

  return (
    <section className="relative h-screen supports-[height:100svh]:h-svh overflow-hidden">
      {/* Animated Background */}
      <div
        ref={heroRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-300 ease-out will-change-transform"
        style={{
          backgroundImage: `url(${currentDest.image})`,
          transform: "scale(1.1)",
        }}
      />

      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />

      {/* Animated Particles */}
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        {PARTICLES.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-white rounded-full animate-float"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Content - Left aligned */}
      <div className="relative z-10 flex items-center h-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-left w-full max-w-2xl">
          <div
            className={cn(
              "transition-all duration-700 ease-out transform",
              isTransitioning
                ? "opacity-0 translate-y-8 blur-sm"
                : "opacity-100 translate-y-0 blur-0"
            )}
          >
            {/* Website Name - Responsive font sizes */}
            <h1 className="text-4xl sm:text-5xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className="font-poppins bg-gradient-to-r from-white via-[#d4af37] to-[#e53e3e] bg-clip-text text-transparent">
                CEYLON HOLIDAY TRIP
              </span>
            </h1>

            <p
              className="text-base sm:text-lg md:text-xl font-semibold italic text-white/90 mb-6 sm:mb-8 max-w-lg leading-relaxed
              backdrop-blur-sm bg-black/20 rounded-lg p-3 sm:p-4 border-l-4 border-[#d4af37]"
            >
              Discover curated journeys in the Pearl of the Indian Ocean.
            </p>

            {/* Enhanced CTA Buttons - Stack on mobile, row on larger screens */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 items-start sm:items-center">
              <Button
                asChild
                className="relative overflow-hidden group bg-gradient-to-r from-[#b45309] to-[#dc2626] text-white font-semibold px-6 sm:px-8 py-4 sm:py-5 rounded-xl transition-all duration-500 hover:scale-105 hover:shadow-2xl border-0 w-full sm:w-auto"
              >
                <Link to="/packages">
                  <span className="relative z-10 flex items-center justify-center sm:justify-start">
                    Explore Packages
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 sm:ml-3 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-[#dc2626] to-[#b45309] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="bg-white/40 backdrop-blur-lg border-white/50 text-white hover:bg-white hover:text-[#1a365d] px-6 py-4 sm:py-5 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide controls: each dot keeps its look but sits in a 24px tap target */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
        <div className="flex items-center bg-white/10 backdrop-blur-lg rounded-full px-1 border border-white/20">
          {DESTINATIONS.map((destination, index) => (
            <button
              key={destination.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentDestination ? "true" : undefined}
              onClick={() => goToDestination(index)}
              className="group p-2 flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-all duration-500",
                  index === currentDestination
                    ? "w-8 sm:w-12 bg-gradient-to-r from-[#d4af37] to-[#e53e3e]"
                    : "w-2 sm:w-3 bg-white/40 group-hover:bg-white/60"
                )}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setIsPaused((p) => !p)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-hidden="true"
        className="absolute bottom-16 sm:bottom-20 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center backdrop-blur-sm bg-black/20">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-gradient-to-b from-[#d4af37] to-[#e53e3e] rounded-full mt-2"
          />
        </div>
      </motion.div>

      {/* Add CSS for float animation */}
      <style>
        {`
          @keyframes float {
            0%, 100% {
              transform: translateY(0) translateX(0);
            }
            50% {
              transform: translateY(-20px) translateX(10px);
            }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
