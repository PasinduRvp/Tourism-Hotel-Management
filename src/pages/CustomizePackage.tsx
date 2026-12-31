import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "@/lib/zod-setup";
import { phoneSchema } from "@/lib/phone";
import emailjs from "@emailjs/browser";
import {
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Camera,
  Utensils,
  Car,
  Send,
  CheckCircle,
  MessageCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useBotGuard } from "@/hooks/use-bot-guard";
import { trackEvent } from "@/lib/analytics";
import CharCount from "../components/CharCount";
import { useSeo } from "../hooks/use-seo";
import { GROUP_DISCOUNT_SUMMARY, getGroupDiscount } from "../lib/pricing";
import Header from "../components/Header";
import ChoiceChips from "../components/ChoiceChips";
import {
  ACTIVITIES, ACTIVITY_GROUPS, DESTINATIONS, DESTINATION_GROUPS, namesFor,
} from "../lib/trip-options";
import { EVENTS, lowestPrice } from "../lib/events";
import Money from "../components/currency/Money";
import Footer from "../components/Footer";

const todayIso = () => new Date().toISOString().slice(0, 10);

const formatTravelDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// Validation schema
const customizationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().email("Please enter a valid email").max(254, "Email is too long"),
  phone: phoneSchema,
  travelers: z
    .number()
    .min(1, "At least 1 traveler required")
    .max(20, "Maximum 20 travelers"),
  duration: z.number().min(1, "Minimum 1 day").max(30, "Maximum 30 days"),
  startDate: z
    .string()
    .min(1, "Please choose your preferred start date")
    .refine((d) => d >= todayIso(), "Start date cannot be in the past"),
  budget: z.enum(["budget", "mid-range", "luxury"], {
    error: "Please select a budget range",
  }),
  destinations: z
    .array(z.string())
    .min(1, "Please select at least one destination"),
  activities: z.array(z.string()).min(1, "Please select at least one activity"),
  events: z.array(z.string()),
  accommodation: z.enum(["budget", "mid-range", "luxury"], {
    error: "Please select accommodation type",
  }),
  transportation: z.enum(["private", "public", "mixed"], {
    error: "Please select transportation preference",
  }),
  dietary: z.string().max(200, "Please keep this under 200 characters").optional(),
  specialRequests: z.string().max(2000, "Please keep this under 2,000 characters").optional(),
});

// EmailJS Configuration
const EMAILJS_CONFIG = {
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  BOOKING_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_BOOKING_TEMPLATE_ID,
  AUTO_REPLY_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID,
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

// WhatsApp Configuration
const WHATSAPP_CONFIG = {
  PHONE_NUMBER: "447460511586",
  COMPANY_NAME: "Ceylon Holiday Trip",
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

const CustomizePackage = () => {
  useSeo({
    title: 'Build a Custom Sri Lanka Tour | Ceylon Holiday Trip',
    description:
      'Tell us your dates, interests and budget and we will build a tailor-made Sri Lanka itinerary with a private driver-guide. Free, no-obligation quote.',
    path: '/customize-package',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionMethod, setSubmissionMethod] = useState<
    "email" | "whatsapp" | null
  >(null);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
    getValues,
  } = useForm<z.infer<typeof customizationSchema>>({
    resolver: zodResolver(customizationSchema),
    defaultValues: {
      travelers: 0,
      duration: 7,
      startDate: "",
      destinations: [],
      activities: [],
      events: [],
    },
  });

  const watchedDestinations = watch("destinations");
  const watchedActivities = watch("activities");
  const watchedEvents = watch("events");
  const watchedRequests = watch("specialRequests");
  const guard = useBotGuard();
  const groupDiscount = getGroupDiscount(Number(watch("travelers")) || 0);

  const groupDiscountLine = (travelers: number) => {
    const discount = getGroupDiscount(travelers);
    return discount
      ? `${discount.label} discount, ${discount.percent}% off the quote`
      : "None";
  };

  const eventNames = (ids: string[]) =>
    EVENTS.filter((e) => ids?.includes(e.slug)).map((e) => e.title).join(", ") || "None";

  const handleDestinationToggle = (destinationId: string) => {
    const current = watchedDestinations || [];
    if (current.includes(destinationId)) {
      setValue(
        "destinations",
        current.filter((id) => id !== destinationId)
      );
    } else {
      setValue("destinations", [...current, destinationId]);
    }
  };

  const handleEventToggle = (slug: string) => {
    const current = watchedEvents || [];
    setValue("events", current.includes(slug) ? current.filter((id) => id !== slug) : [...current, slug]);
  };

  const handleActivityToggle = (activityId: string) => {
    const current = watchedActivities || [];
    if (current.includes(activityId)) {
      setValue(
        "activities",
        current.filter((id) => id !== activityId)
      );
    } else {
      setValue("activities", [...current, activityId]);
    }
  };

  const getBudgetLabel = (budget: string) => {
    const labels = {
      budget: "Budget ($130-160/day)",
      "mid-range": "Mid-range ($170-200/day)",
      luxury: "Luxury ($230+/day)",
    };
    return labels[budget as keyof typeof labels] || budget;
  };

  const getAccommodationLabel = (acc: string) => {
    const labels = {
      budget: "Budget Hotels/Guesthouses",
      "mid-range": "Mid-range Hotels",
      luxury: "Luxury Resorts",
    };
    return labels[acc as keyof typeof labels] || acc;
  };

  const getTransportationLabel = (trans: string) => {
    const labels = {
      private: "Private Vehicle",
      public: "Public Transport",
      mixed: "Mixed (Private + Public)",
    };
    return labels[trans as keyof typeof labels] || trans;
  };

  const sendAdminNotification = async (data: any) => {
    const selectedDestinations = namesFor(data.destinations, DESTINATIONS);
    const selectedActivities = namesFor(data.activities, ACTIVITIES);

    const templateParams = {
      to_name: "Ceylon Holiday Trip Team",
      from_name: data.name,
      from_email: data.email,
      reply_to: data.email,
      package_name: "Custom Trip Package",
      package_duration: `${data.duration} days`,
      package_price: getBudgetLabel(data.budget),
      country: selectedDestinations,
      country_flag: "🇱🇰",
      passengers: data.travelers.toString(),
      message: `
CUSTOMIZATION DETAILS:
━━━━━━━━━━━━━━━━━━━━
Preferred start date: ${formatTravelDate(data.startDate)}
Group discount: ${groupDiscountLine(data.travelers)}
Phone: ${data.phone}
Destinations: ${selectedDestinations}
Activities: ${selectedActivities}
Events: ${eventNames(data.events)}
Accommodation: ${getAccommodationLabel(data.accommodation)}
Transportation: ${getTransportationLabel(data.transportation)}
Dietary Restrictions: ${data.dietary || "None"}
Special Requests: ${data.specialRequests || "None"}
      `.trim(),
      submission_date: new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      submission_time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };

    console.log("📧 Sending admin notification...");
    await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.BOOKING_TEMPLATE_ID,
      templateParams,
      EMAILJS_CONFIG.PUBLIC_KEY
    );
    console.log("✅ Admin notification sent");
  };

  const sendCustomerAutoReply = async (data: any) => {
    const selectedDestinations = namesFor(data.destinations, DESTINATIONS);
    const selectedActivities = namesFor(data.activities, ACTIVITIES);

    const templateParams = {
      to_name: data.name,
      to_email: data.email,
      from_name: "Ceylon Holiday Trip",
      reply_to: "ceylonholidaytrip@gmail.com",
      customer_name: data.name,
      customer_email: data.email,
      package_name: "Custom Sri Lanka Trip",
      package_duration: `${data.duration} days`,
      package_price: getBudgetLabel(data.budget),
      country: selectedDestinations,
      country_flag: "🇱🇰",
      passengers: data.travelers.toString(),
      message: `
YOUR CUSTOMIZATION:
Preferred start date: ${formatTravelDate(data.startDate)}
Group discount: ${groupDiscountLine(data.travelers)}
Destinations: ${selectedDestinations}
Activities: ${selectedActivities}
Events: ${eventNames(data.events)}
Accommodation: ${getAccommodationLabel(data.accommodation)}
Transportation: ${getTransportationLabel(data.transportation)}
Dietary: ${data.dietary || "None"}
Special Requests: ${data.specialRequests || "None"}
      `.trim(),
      submission_date: new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      submission_time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };

    console.log("📨 Sending customer auto-reply...");
    await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID,
      templateParams,
      EMAILJS_CONFIG.PUBLIC_KEY
    );
    console.log("✅ Customer auto-reply sent");
  };

  const sendWhatsAppNotification = (data: any) => {
    const selectedDestinations = namesFor(data.destinations, DESTINATIONS);
    const selectedActivities = namesFor(data.activities, ACTIVITIES);

    const message = `🌴 *NEW CUSTOM TRIP REQUEST* 🌴

*Customer Details:*
👤 Name: ${data.name}
📧 Email: ${data.email}
📞 Phone: ${data.phone}

*Trip Preferences:*
👥 Travelers: ${data.travelers}
🗓️ Start date: ${formatTravelDate(data.startDate)}
📅 Duration: ${data.duration} days
💰 Budget: ${getBudgetLabel(data.budget)}
🎟️ Group discount: ${groupDiscountLine(data.travelers)}

*Destinations:* ${selectedDestinations}

*Activities:* ${selectedActivities}

*Events:* ${eventNames(data.events)}

*Additional Preferences:*
🏨 Accommodation: ${getAccommodationLabel(data.accommodation)}
🚗 Transportation: ${getTransportationLabel(data.transportation)}
🍽️ Dietary: ${data.dietary || "None"}
💫 Special Requests: ${data.specialRequests || "None"}

*Submitted on:* ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}

Please check the customer's email for follow-up.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.PHONE_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleEmailSubmit = async (data: any) => {
    if (guard.isBot()) { setIsSubmitted(true); return; }
    setIsSubmitting(true);
    setSubmissionMethod("email");

    try {
      console.log("🚀 Starting email process...");

      // Send admin notification
      await sendAdminNotification(data);

      // Send customer auto-reply
      await sendCustomerAutoReply(data);

      console.log("🎉 Email process completed successfully!");

      setIsSubmitted(true);
      trackEvent("generate_lead", { method: "email", form: "custom_trip" });
      reset();
      toast({
        title: "Request Submitted via Email!",
        description:
          "Check your email for confirmation. We'll contact you within 24 hours.",
      });
    } catch (error: any) {
      console.error("❌ Email submission error:", error);
      toast({
        title: "Email Failed",
        description:
          "Failed to send email. Please try WhatsApp or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
      setSubmissionMethod(null);
    }
  };

  const handleWhatsAppSubmit = async (data: any) => {
    if (guard.isBot()) { setIsSubmitted(true); return; }
    setIsSubmitting(true);
    setSubmissionMethod("whatsapp");

    try {
      console.log("📱 Starting WhatsApp process...");

      // Send WhatsApp notification
      sendWhatsAppNotification(data);

      console.log("🎉 WhatsApp process completed successfully!");

      setIsSubmitted(true);
      trackEvent("generate_lead", { method: "whatsapp", form: "custom_trip" });
      reset();
      toast({
        title: "Request Submitted via WhatsApp!",
        description:
          "We've received your request and will contact you within 24 hours.",
      });
    } catch (error: any) {
      console.error("❌ WhatsApp submission error:", error);
      toast({
        title: "WhatsApp Failed",
        description:
          "Failed to open WhatsApp. Please try email or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
      setSubmissionMethod(null);
    }
  };

  const onSubmit = (data: any) => {
    // This is now handled by individual button handlers
    // Keeping this for form validation
    return data;
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen">
        <Header />
        <main id="main">
        <section className="pt-20 pb-12 bg-gradient-to-r from-[#d4af37] to-[#e53e3e]">
          <div className="container mx-auto px-4 text-center">
            <div className="animate-fade-in">
              <CheckCircle className="h-24 w-24 text-white mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-poppins">
                Request Submitted!
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                {submissionMethod === "email"
                  ? "Thank you for your customization request! Check your email for confirmation. Our travel experts will review your preferences and contact you within 24 hours with a personalized itinerary."
                  : "Thank you for your customization request! We've received your details via WhatsApp and our travel experts will contact you within 24 hours with a personalized itinerary."}
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setSubmissionMethod(null);
                }}
                className="mt-8 bg-white text-[#b45309] px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors"
              >
                Customize Another Trip
              </button>
            </div>
          </div>
        </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main id="main">
      {/* Hero Section - Updated with gold to red gradient */}
      <section className="pt-32 pb-12 bg-gradient-to-r from-[#d4af37] to-[#e53e3e]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-poppins animate-fade-in text-white">
            Customize Your Trip
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto animate-fade-in">
            Tell us about your dream Sri Lankan adventure, and we'll create a
            personalized itinerary just for you.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="max-w-4xl mx-auto px-4">
          <form onSubmit={handleSubmit(onSubmit)} className="relative space-y-8">
            {guard.trap}
            {/* Personal Information */}
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-fade-in border border-amber-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center font-poppins">
                <Users className="h-6 w-6 mr-3 text-[#d4af37]" />
                Personal Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="custom-name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    {...register("name")}
                    maxLength={100}
                    id="custom-name"
                    autoComplete="name"
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="custom-email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    {...register("email")}
                    maxLength={254}
                    id="custom-email"
                    autoComplete="email" inputMode="email"
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="custom-phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone / WhatsApp *
                  </label>
                  <input
                    {...register("phone")}
                    maxLength={30}
                    id="custom-phone"
                    autoComplete="tel" inputMode="tel"
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                    placeholder="+44 7000 000000"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="custom-travelers" className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Travelers *
                  </label>
                  <input
                    {...register("travelers", { valueAsNumber: true })}
                    id="custom-travelers"
                    inputMode="numeric"
                    type="number"
                    min="1"
                    max="20"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                  />
                  {errors.travelers && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.travelers.message}
                    </p>
                  )}
                  {groupDiscount ? (
                    <p className="mt-1 text-sm font-semibold text-green-700">
                      {groupDiscount.label} discount: {groupDiscount.percent}% off your quote
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-gray-600">
                      Travel together and save: {GROUP_DISCOUNT_SUMMARY}.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Trip Preferences */}
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-fade-in border border-amber-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center font-poppins">
                <Calendar className="h-6 w-6 mr-3 text-[#e53e3e]" />
                Trip Preferences
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="custom-start-date" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Start Date *
                  </label>
                  <input
                    {...register("startDate")}
                    id="custom-start-date"
                    type="date"
                    min={todayIso()}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                  />
                  {errors.startDate && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.startDate.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="custom-duration" className="block text-sm font-medium text-gray-700 mb-2">
                    Trip Duration (Days) *
                  </label>
                  <input
                    {...register("duration", { valueAsNumber: true })}
                    id="custom-duration"
                    inputMode="numeric"
                    type="number"
                    min="1"
                    max="30"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                  />
                  {errors.duration && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.duration.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="custom-budget" className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Range *
                  </label>
                  <select
                    {...register("budget")}
                    id="custom-budget"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                  >
                    <option value="">Select budget</option>
                    <option value="budget">Budget ($130-160/day)</option>
                    <option value="mid-range">Mid-range ($170-200/day)</option>
                    <option value="luxury">Luxury ($230+/day)</option>
                  </select>
                  {errors.budget && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.budget.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Destinations */}
              <div className="mb-8">
                <ChoiceChips
                  id="custom-destinations-label"
                  label="Preferred Destinations *"
                  groups={DESTINATION_GROUPS}
                  selected={watchedDestinations || []}
                  onToggle={handleDestinationToggle}
                  error={errors.destinations?.message}
                />
              </div>

              {/* Activities */}
              <div className="mb-2">
                <ChoiceChips
                  id="custom-activities-label"
                  label="Preferred Activities *"
                  groups={ACTIVITY_GROUPS}
                  selected={watchedActivities || []}
                  onToggle={handleActivityToggle}
                  error={errors.activities?.message}
                />
              </div>
            </div>

            {/* Events */}
            <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-8 animate-fade-in border border-amber-200">
              <h2 className="text-2xl font-bold text-gray-900 font-poppins">Add an event to your trip</h2>
              <p className="mt-1 mb-6 text-sm text-gray-600">Optional. Pick any that interest you and we'll fit them into your itinerary.</p>
              <ul className="flex flex-wrap justify-center gap-4">
                {EVENTS.map((event) => {
                  const added = !!watchedEvents?.includes(event.slug);
                  const from = lowestPrice(event);
                  return (
                    <li
                      key={event.slug}
                      className={`flex w-full sm:w-[calc(50%-0.5rem)] sm:flex-col overflow-hidden rounded-xl border-2 transition-colors ${added ? "border-[#b45309] bg-amber-50" : "border-gray-200 bg-white"}`}
                    >
                      <img src={event.image} alt={event.imageAlt} style={{ objectPosition: event.imagePosition }} loading="lazy" decoding="async" className="w-28 sm:w-full sm:h-36 shrink-0 object-cover" />
                      <div className="flex flex-1 flex-col p-3 sm:p-4">
                        <h3 className="font-bold text-gray-900 leading-snug">{event.title}</h3>
                        <p className="text-xs text-gray-600 mt-0.5">{event.duration}</p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">
                          {from === null ? "Price on request" : <>From <Money usd={from} /> per person</>}
                        </p>
                        <div className="mt-auto pt-3 flex items-center gap-3">
                          <button
                            type="button"
                            aria-pressed={added}
                            onClick={() => handleEventToggle(event.slug)}
                            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${added ? "bg-[#b45309] text-white" : "border border-[#b45309] text-[#b45309] hover:bg-amber-50"}`}
                          >
                            {added ? "✓ Added" : "Add"}
                          </button>
                          <a href={event.path} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gray-700 underline underline-offset-2 hover:text-[#b45309]">
                            Details
                          </a>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Accommodation & Transportation */}
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-fade-in border border-amber-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center font-poppins">
                <Car className="h-6 w-6 mr-3 text-[#e53e3e]" />
                Accommodation & Transportation
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="custom-accommodation" className="block text-sm font-medium text-gray-700 mb-2">
                    Accommodation Type *
                  </label>
                  <select
                    {...register("accommodation")}
                    id="custom-accommodation"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                  >
                    <option value="">Select accommodation</option>
                    <option value="budget">Budget Hotels/Guesthouses</option>
                    <option value="mid-range">Mid-range Hotels</option>
                    <option value="luxury">Luxury Resorts</option>
                  </select>
                  {errors.accommodation && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.accommodation.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="custom-transportation" className="block text-sm font-medium text-gray-700 mb-2">
                    Transportation Preference *
                  </label>
                  <select
                    {...register("transportation")}
                    id="custom-transportation"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                  >
                    <option value="">Select transportation</option>
                    <option value="private">Private Vehicle</option>
                    <option value="public">Public Transport</option>
                    <option value="mixed">Mixed (Private + Public)</option>
                  </select>
                  {errors.transportation && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.transportation.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-fade-in border border-amber-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center font-poppins">
                <Utensils className="h-6 w-6 mr-3 text-gray-600" />
                Additional Information
              </h2>

              <div className="space-y-6">
                <div>
                  <label htmlFor="custom-dietary" className="block text-sm font-medium text-gray-700 mb-2">
                    Dietary Restrictions
                  </label>
                  <input
                    {...register("dietary")}
                    maxLength={200}
                    id="custom-dietary"
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors bg-white text-gray-900"
                    placeholder="e.g., vegetarian, gluten-free, allergies"
                  />
                </div>

                <div>
                  <label htmlFor="custom-requests" className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requests or Notes
                  </label>
                  <textarea
                    {...register("specialRequests")}
                    maxLength={2000}
                    id="custom-requests"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent transition-colors resize-none bg-white text-gray-900"
                    placeholder="Any special requirements, accessibility needs, or additional preferences..."
                  />
                  <CharCount value={watchedRequests} max={2000} />
                </div>
              </div>
            </div>

            <p className="mt-4 text-m text-gray-600 text-center">
              Choose your preferred method to submit your customization request.
              We'll get back to you within 24 hours.
            </p>

            {/* Submit Buttons */}
            <div className="text-center animate-fade-in space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  type="button"
                  onClick={handleSubmit(handleEmailSubmit)}
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-[#b45309] to-[#dc2626] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-[#dc2626] hover:to-[#b45309] focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 hover:scale-105 flex-1 max-w-md"
                >
                  {isSubmitting && submissionMethod === "email" ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      <span>Send via Email</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSubmit(handleWhatsAppSubmit)}
                  disabled={isSubmitting}
                  className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 hover:scale-105 flex-1 max-w-md"
                >
                  {isSubmitting && submissionMethod === "whatsapp" ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <MessageCircle className="h-5 w-5" />
                      <span>Send via WhatsApp</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
};

export default CustomizePackage;
