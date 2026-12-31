import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Clock, Mail, MessageCircle, Phone, User } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/shared-ui/PageHero";
import { BTN_OUTLINE, BTN_PRIMARY, FIELD } from "../components/shared-ui/styles";
import { useSeo } from "../hooks/use-seo";
import { useToast } from "@/hooks/use-toast";
import { useBotGuard } from "@/hooks/use-bot-guard";
import { trackEvent } from "@/lib/analytics";
import { PHONE_HINT, PHONE_PATTERN } from "@/lib/phone";
import CharCount from "../components/CharCount";

const EMPTY_FORM = { name: "", email: "", phone: "", subject: "", message: "" };

const CONTACT_INFO = [
  {
    icon: Phone,
    title: "Phone & WhatsApp",
    details: "+44 7460 511586",
    description: "Mon to Sun 9am to 8pm",
    link: "https://wa.me/447460511586",
  },
  {
    icon: Mail,
    title: "Email",
    details: "ceylonholidaytrip@gmail.com",
    description: "Send us your query anytime!",
    link: "mailto:ceylonholidaytrip@gmail.com",
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: "Monday - Sunday",
    description: "9:00 AM - 8:00 PM",
  },
];

const LABEL = "mb-1.5 block text-sm font-semibold text-gray-700";

const Contact = () => {
  useSeo({
    title: 'Contact Ceylon Holiday Trip | Sri Lanka Tour Enquiries',
    description:
      'Get in touch about a Sri Lanka tour. Call or WhatsApp +44 7460 511586, or send your trip details and we will reply with a tailored quote.',
    path: '/contact',
  });

  const { toast } = useToast();

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const guard = useBotGuard();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (guard.isBot()) { setIsSubmitted(true); return; }
    setIsSubmitting(true);

    try {
      const whatsappMessage = [
        "*📞 Contact Request - Ceylon Holiday Trip*",
        "",
        `*Name:* ${formData.name}`,
        `*Email:* ${formData.email}`,
        `*Phone:* ${formData.phone}`,
        `*Subject:* ${formData.subject}`,
        "",
        "*Message:*",
        formData.message,
        "",
        "*Submitted via Website*",
      ].join("\n");

      // Encode the whole message: raw user input must not be spliced into the
      // query string, or characters like & and # truncate the text and inject
      // extra query parameters.
      const whatsappLink = `https://wa.me/447460511586?text=${encodeURIComponent(whatsappMessage)}`;

      window.open(whatsappLink, "_blank", "noopener,noreferrer");
      trackEvent("generate_lead", { method: "whatsapp", form: "contact" });
      setFormData(EMPTY_FORM);
      setIsSubmitted(true);
    } catch (error) {
      console.error("WhatsApp submission error:", error);
      toast({
        title: "We couldn't open WhatsApp",
        description: "Please message us directly on +44 7460 511586, or email ceylonholidaytrip@gmail.com.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main id="main" className="bg-[#faf6ef] px-4 pt-32 pb-20">
          <div className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-xl sm:p-12" role="status">
            <CheckCircle className="mx-auto h-16 w-16 text-green-600" aria-hidden="true" />
            <h1 className="mt-5 text-2xl font-bold font-poppins text-gray-900 sm:text-3xl">Opening WhatsApp!</h1>
            <p className="mx-auto mt-3 max-w-md leading-relaxed text-gray-600">
              Thank you for contacting Ceylon Holiday Trip. We're opening WhatsApp for you to complete your message.
              Our team will respond within 2 hours during business hours.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button type="button" onClick={() => setIsSubmitted(false)} className={BTN_PRIMARY}>
                Send Another Message
              </button>
              <Link to="/" className={BTN_OUTLINE}>Back to Home</Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const canSubmit = !isSubmitting && formData.name && formData.email && formData.phone && formData.subject && formData.message;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="main">
        <PageHero
          eyebrow="Contact"
          title="Contact Us"
          image={{ src: "/bb.webp", alt: "Sambar deer on misty highland grassland" }}
          intro={
            <p>
              Get in touch with our travel experts via WhatsApp. We're here to help you plan your perfect Sri Lankan
              adventure.
            </p>
          }
        />

        <section className="bg-[#faf6ef] py-16 sm:py-20">
          <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
            {/* Contact information */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b45309]">Get in touch</p>
              <h2 className="mt-2 text-3xl font-bold font-poppins text-gray-900 sm:text-4xl">We'd love to hear from you</h2>
              <p className="mt-4 text-lg leading-relaxed text-gray-700">
                Have questions about our packages? Need help customizing your trip? Message us directly on WhatsApp for
                the fastest response!
              </p>

              <ul className="mt-8 space-y-3">
                {CONTACT_INFO.map((item) => {
                  const body = (
                    <>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#b45309] to-[#dc2626] text-white">
                        <item.icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-gray-500">{item.title}</span>
                        <span className="block break-words font-semibold text-gray-900">{item.details}</span>
                        <span className="block text-sm text-gray-600">{item.description}</span>
                      </span>
                    </>
                  );
                  const cls = "flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm";
                  return (
                    <li key={item.title}>
                      {item.link ? (
                        <a
                          href={item.link}
                          target={item.link.startsWith("http") ? "_blank" : undefined}
                          rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                          className={`${cls} transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]`}
                        >
                          {body}
                        </a>
                      ) : (
                        <div className={cls}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-5">
                <h3 className="flex items-center gap-2 font-semibold text-green-900">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Why WhatsApp?
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-green-900">
                  <li>• Instant responses during business hours</li>
                  <li>• Share photos and documents easily</li>
                  <li>• Quick updates about your booking</li>
                  <li>• 24/7 accessibility</li>
                </ul>
              </div>
            </div>

            {/* Contact form */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl sm:p-8">
              <h2 className="flex items-center gap-2 text-2xl font-bold font-poppins text-gray-900">
                <MessageCircle className="h-6 w-6 text-[#128C7E]" aria-hidden="true" />
                Message us on WhatsApp
              </h2>
              <p className="mt-1 text-sm text-gray-600">Fill this in and we'll open WhatsApp with your message ready to send.</p>

              <form className="relative mt-6 space-y-5" onSubmit={handleWhatsAppSubmit}>
                {guard.trap}
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={LABEL}>Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" aria-hidden="true" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        maxLength={100}
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className={`${FIELD} pl-11`}
                        placeholder="Your Name"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className={LABEL}>Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" aria-hidden="true" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        maxLength={254}
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={`${FIELD} pl-11`}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className={LABEL}>Phone / WhatsApp *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" aria-hidden="true" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        maxLength={30}
                        autoComplete="tel"
                        required
                        pattern={PHONE_PATTERN}
                        title={PHONE_HINT}
                        value={formData.phone}
                        onChange={handleChange}
                        className={`${FIELD} pl-11`}
                        placeholder="+44 7000 000000"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className={LABEL}>Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className={FIELD}
                    >
                      <option value="">Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Package Customization">Package Customization</option>
                      <option value="Booking Assistance">Booking Assistance</option>
                      <option value="Price Inquiry">Price Inquiry</option>
                      <option value="Custom Tour">Custom Tour Request</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={LABEL}>Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    maxLength={2000}
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`${FIELD} resize-y`}
                    placeholder="Tell us about your dream Sri Lankan adventure..."
                  />
                  <CharCount value={formData.message} max={2000} />
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-6 py-4 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-[#0f7a6e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#128C7E] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-b-2 border-white" />
                      Opening WhatsApp...
                    </>
                  ) : (
                    <>
                      <MessageCircle className="h-6 w-6" aria-hidden="true" />
                      Continue on WhatsApp
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-gray-500">
                  * Required fields. We'll open WhatsApp with your pre-filled message for you to send.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
