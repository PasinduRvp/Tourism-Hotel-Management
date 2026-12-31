import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import CookieBanner from "./components/CookieBanner";
import FestiveLayer from "./components/festive/FestiveLayer";
import Home from "./pages/Home";

// Home stays eager so the landing page has no loading flash; every other route
// is fetched on demand to keep the initial bundle small on mobile.
const Packages = lazy(() => import("./pages/Packages"));
const Package7Days = lazy(() => import("./pages/Package7Days"));
const Events = lazy(() => import("./pages/events/Events"));
const YogaRetreat = lazy(() => import("./pages/events/YogaRetreat"));
const Pranavya = lazy(() => import("./pages/events/Pranavya"));
const BelihuloyaAdventures = lazy(() => import("./pages/events/BelihuloyaAdventures"));
const SouthCoastAdventures = lazy(() => import("./pages/events/SouthCoastAdventures"));
const AyurvedaWellness = lazy(() => import("./pages/events/AyurvedaWellness"));
const Package14Days = lazy(() => import("./pages/Package14Days"));
const Package21Days = lazy(() => import("./pages/Package21Days"));
const Gallery = lazy(() => import("./pages/Gallery"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const CustomizePackage = lazy(() => import("./pages/CustomizePackage"));
const NotFound = lazy(() => import("./pages/NotFound"));
// PRIVACY POLICY (hidden for now): uncomment to bring it back
// const Privacy = lazy(() => import("./pages/Privacy"));

const queryClient = new QueryClient();

const PageFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-amber-50">
    <div className="h-10 w-10 rounded-full border-4 border-amber-200 border-t-[#e53e3e] animate-spin" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:text-gray-900 focus:shadow-lg"
        >
          Skip to content
        </a>
        <WhatsAppButton />
        <CookieBanner />
        <FestiveLayer />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/packages/7-days" element={<Package7Days />} />
            <Route path="/packages/14-days" element={<Package14Days />} />
            <Route path="/packages/21-days" element={<Package21Days />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/yoga-retreat" element={<YogaRetreat />} />
            <Route path="/events/pranavya" element={<Pranavya />} />
            <Route path="/events/belihuloya-adventures" element={<BelihuloyaAdventures />} />
            <Route path="/events/south-coast-adventures" element={<SouthCoastAdventures />} />
            <Route path="/events/ayurveda-wellness" element={<AyurvedaWellness />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/customize-package" element={<CustomizePackage />} />
            {/* PRIVACY POLICY (hidden for now): uncomment to bring it back */}
            {/* <Route path="/privacy" element={<Privacy />} /> */}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
