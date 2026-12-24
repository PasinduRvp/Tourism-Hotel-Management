import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X, Phone } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
import { useFestive } from "./festive/use-festive";
import { GreetingStrip, SantaHat, StringLights } from "./festive/HeaderDecorations";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Packages", to: "/packages" },
  { label: "Events", to: "/events" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const { active: festive } = useFestive();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/98 backdrop-blur-lg shadow-lg border-b border-gray-200/50"
          : "bg-gradient-to-b from-black/30 to-transparent"
      }`}
    >
      {festive && <GreetingStrip />}
      <nav aria-label="Main" className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex items-center space-x-3 group">
            <span className="relative shrink-0">
              <img
                src="/CHT_LOGO_sm.png"
                alt=""
                width={48}
                height={48}
                className="w-12 h-12 object-contain group-hover:scale-105 transition-transform"
              />
              {festive && <SantaHat />}
            </span>
            <div>
              <span
                className={`block text-xl font-bold transition-colors ${
                  isScrolled ? "text-gray-900" : "text-white"
                }`}
              >
                CEYLON HOLIDAY TRIP
              </span>
              <span
                className={`block text-xs font-medium transition-colors ${
                  isScrolled ? "text-gray-600" : "text-white/90"
                }`}
              >
                SRI LANKA
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                className={`font-medium transition-all duration-200 hover:scale-105 relative group ${
                  isScrolled
                    ? "text-gray-900 hover:text-[#dc2626]"
                    : "text-white hover:text-white/95"
                }`}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                        isActive ? "w-full" : "w-0"
                      } ${isScrolled ? "bg-[#dc2626]" : "bg-white"}`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            <a
              href={PHONE_TEL}
              onClick={() => trackEvent("contact_click", { method: "phone", location: "header" })}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl backdrop-blur-md border transition-all duration-300 hover:scale-105 ${
                isScrolled
                  ? "bg-white/80 border-gray-300/50 text-gray-700 hover:bg-white hover:shadow-lg"
                  : "bg-white/20 border-white/30 text-white hover:bg-white/30 hover:shadow-lg"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">{PHONE_DISPLAY}</span>
            </a>

            <Button
              asChild
              className="w-40 px-0 py-4 bg-gradient-to-r from-[#b45309] to-[#dc2626]
              hover:from-[#b45309] hover:to-[#dc2626] text-white font-semibold text-sm
              rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Link to="/packages">Plan Your Trip</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2.5 rounded-lg transition-colors ${
              isScrolled
                ? "text-gray-700 hover:bg-white/60"
                : "text-white hover:bg-white/20"
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation: invisible when closed so its links leave the tab order */}
        <div
          id="mobile-menu"
          className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden ${
            isOpen ? "visible max-h-[500px] opacity-100 mt-3" : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-200/50 p-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block w-full text-left py-3 px-4 rounded-lg transition-all duration-200 font-medium hover:translate-x-2 hover:bg-red-50 hover:text-[#dc2626] ${
                    isActive ? "bg-red-50 text-[#dc2626]" : "text-gray-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="border-t border-gray-200 pt-4 mt-2">
              <a
                href={PHONE_TEL}
                onClick={() => trackEvent("contact_click", { method: "phone", location: "mobile_menu" })}
                className="w-full flex items-center justify-center space-x-2 py-3 px-4 mb-3
                bg-gradient-to-r from-white/80 to-white/60 backdrop-blur-md
                border border-gray-300/50 text-gray-700 rounded-xl
                transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">{PHONE_DISPLAY}</span>
              </a>

              <Button
                asChild
                className="w-full py-4 text-lg bg-gradient-to-r from-[#b45309] to-[#dc2626]
                hover:from-[#dc2626] hover:to-[#b45309] text-white font-semibold
                rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                <Link to="/packages" onClick={closeMenu}>
                  Plan Your Trip
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
      {festive && <StringLights />}
    </header>
  );
};

export default Header;
