import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { WHATSAPP_URL } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";

// Package and event detail pages have their own sticky bar in the same corner,
// so the floating button stays off them to avoid two overlapping calls to action.
const WhatsAppButton = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/packages/") || pathname.startsWith("/events/")) return null;

  return (
    <a
      href={WHATSAPP_URL}
      onClick={() => trackEvent("contact_click", { method: "whatsapp", location: "floating_button" })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lg transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#128C7E] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
    </a>
  );
};

export default WhatsAppButton;
