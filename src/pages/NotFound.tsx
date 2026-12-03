import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  // The server answers every path with 200, so tell crawlers not to index this one
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page not found | Ceylon Holiday Trip";

    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <Header />
      <main id="main" className="flex-1 flex items-center justify-center px-4 pt-36 pb-20">
        <div className="text-center max-w-lg">
          <p className="text-7xl font-bold font-poppins bg-gradient-to-r from-[#b45309] to-[#dc2626] bg-clip-text text-transparent">
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold text-gray-900 font-poppins">
            We can't find that page
          </h1>
          <p className="mt-3 text-gray-600">
            The link may be out of date. Our tour packages and contact details are a click away.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/packages"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-white bg-gradient-to-r from-[#b45309] to-[#dc2626] shadow-lg transition-transform duration-300 hover:scale-105"
            >
              View tour packages
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-[#b45309] border-2 border-[#b45309] bg-white/70 transition-transform duration-300 hover:scale-105"
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
