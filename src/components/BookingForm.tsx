import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from '@/lib/zod-setup';
import emailjs from '@emailjs/browser';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  User, Mail, Users, MessageSquare, CheckCircle,
  Flag, Send, MessageCircle, AlertCircle, Tag, Car, Hotel, Phone, CalendarDays,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useBotGuard } from '@/hooks/use-bot-guard';
import { trackEvent } from '@/lib/analytics';
import CharCount from './CharCount';
import Money from './currency/Money';
import {
  VEHICLE_TIERS, HOTEL_TIERS, GROUP_DISCOUNT_SUMMARY, getGroupDiscount,
  type VehicleId, type HotelId,
} from '@/lib/pricing';

const todayIso = () => new Date().toISOString().slice(0, 10);

const formatTravelDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

// ─── Schema ───────────────────────────────────────────────────────────────────
// Upper bounds keep a pasted wall of text out of the email/WhatsApp payload
const bookingSchema = z.object({
  name:       z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  email:      z.string().email('Please enter a valid email').max(254, 'Email is too long'),
  phone:      z.string().max(30, 'Phone number is too long').optional(),
  startDate:  z.string().min(1, 'Please choose your preferred start date')
                .refine(d => d >= todayIso(), 'Start date cannot be in the past'),
  country:    z.string().min(1, 'Please select your country'),
  passengers: z.number().min(1, 'At least 1 passenger required').max(20, 'Maximum 20 passengers'),
  message:    z.string().max(2000, 'Message must be under 2000 characters').optional(),
  promoCode:  z.string().max(40, 'Promo code is too long').optional(),
});
type BookingFormData = z.infer<typeof bookingSchema>;

// ─── Props ────────────────────────────────────────────────────────────────────
interface BookingFormProps {
  packageName:     string;   // e.g. "Cultural Triangle"
  packagePrice:    string;   // e.g. "From $469"
  packageDuration: string;   // e.g. "7 Days" | "14 Days" | "21 Days"
}

const getTierTotal = (rate: number, days: number | null): number | null =>
  days ? rate * days : null;

// ─── Colours per vehicle ──────────────────────────────────────────────────────
const VEHICLE_COLORS: Record<VehicleId, {
  border: (sel: boolean) => string;
  bg:     (sel: boolean) => string;
  badge:  string;
  check:  string;
  price:  (sel: boolean) => string;
  rate:   (sel: boolean) => string;
}> = {
  'wagon-r': {
    border: s => s ? 'border-blue-500'   : 'border-gray-200',
    bg:     s => s ? 'bg-blue-50'        : 'bg-white hover:bg-blue-50',
    badge:  'bg-blue-100 text-blue-700',
    check:  'bg-blue-500',
    price:  s => s ? 'text-blue-700'     : 'text-gray-800',
    rate:   s => s ? 'text-blue-700'     : 'text-gray-600',
  },
  sedan: {
    border: s => s ? 'border-indigo-500' : 'border-gray-200',
    bg:     s => s ? 'bg-indigo-50'      : 'bg-white hover:bg-indigo-50',
    badge:  'bg-indigo-100 text-indigo-700',
    check:  'bg-indigo-500',
    price:  s => s ? 'text-indigo-700'   : 'text-gray-800',
    rate:   s => s ? 'text-indigo-700'   : 'text-gray-600',
  },
  suv: {
    border: s => s ? 'border-purple-500' : 'border-gray-200',
    bg:     s => s ? 'bg-purple-50'      : 'bg-white hover:bg-purple-50',
    badge:  'bg-purple-100 text-purple-700',
    check:  'bg-purple-500',
    price:  s => s ? 'text-purple-700'   : 'text-gray-800',
    rate:   s => s ? 'text-purple-700'   : 'text-gray-600',
  },
};

// ─── Colours per hotel tier ───────────────────────────────────────────────────
const HOTEL_COLORS: Record<HotelId, {
  border: (sel: boolean) => string;
  bg:     (sel: boolean) => string;
  badge:  string;
  check:  string;
  price:  (sel: boolean) => string;
  rate:   (sel: boolean) => string;
}> = {
  budget: {
    border: s => s ? 'border-teal-500'   : 'border-gray-200',
    bg:     s => s ? 'bg-teal-50'        : 'bg-white hover:bg-teal-50',
    badge:  'bg-teal-100 text-teal-700',
    check:  'bg-teal-500',
    price:  s => s ? 'text-teal-700'     : 'text-gray-800',
    rate:   s => s ? 'text-teal-700'     : 'text-gray-600',
  },
  'mid-range': {
    border: s => s ? 'border-amber-500'  : 'border-gray-200',
    bg:     s => s ? 'bg-amber-50'       : 'bg-white hover:bg-amber-50',
    badge:  'bg-amber-100 text-amber-700',
    check:  'bg-amber-500',
    price:  s => s ? 'text-amber-700'    : 'text-gray-800',
    rate:   s => s ? 'text-amber-700'    : 'text-gray-600',
  },
  luxury: {
    border: s => s ? 'border-rose-500'   : 'border-gray-200',
    bg:     s => s ? 'bg-rose-50'        : 'bg-white hover:bg-rose-50',
    badge:  'bg-rose-100 text-rose-700',
    check:  'bg-rose-500',
    price:  s => s ? 'text-rose-700'     : 'text-gray-800',
    rate:   s => s ? 'text-rose-700'     : 'text-gray-600',
  },
};

// ─── EmailJS ──────────────────────────────────────────────────────────────────
const EMAILJS_CONFIG = {
  SERVICE_ID:            import.meta.env.VITE_EMAILJS_SERVICE_ID,
  BOOKING_TEMPLATE_ID:   import.meta.env.VITE_EMAILJS_BOOKING_TEMPLATE_ID,
  AUTO_REPLY_TEMPLATE_ID:import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID,
  PUBLIC_KEY:            import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

// ─── Countries ────────────────────────────────────────────────────────────────
const COUNTRIES = [
  { code: 'AU', name: 'Australia',      flag: '🇦🇺' },
  { code: 'CA', name: 'Canada',         flag: '🇨🇦' },
  { code: 'CN', name: 'China',          flag: '🇨🇳' },
  { code: 'DK', name: 'Denmark',        flag: '🇩🇰' },
  { code: 'FI', name: 'Finland',        flag: '🇫🇮' },
  { code: 'FR', name: 'France',         flag: '🇫🇷' },
  { code: 'DE', name: 'Germany',        flag: '🇩🇪' },
  { code: 'IN', name: 'India',          flag: '🇮🇳' },
  { code: 'IT', name: 'Italy',          flag: '🇮🇹' },
  { code: 'JP', name: 'Japan',          flag: '🇯🇵' },
  { code: 'LK', name: 'Sri Lanka',      flag: '🇱🇰' },
  { code: 'NL', name: 'Netherlands',    flag: '🇳🇱' },
  { code: 'NO', name: 'Norway',         flag: '🇳🇴' },
  { code: 'KR', name: 'South Korea',    flag: '🇰🇷' },
  { code: 'ES', name: 'Spain',          flag: '🇪🇸' },
  { code: 'SE', name: 'Sweden',         flag: '🇸🇪' },
  { code: 'CH', name: 'Switzerland',    flag: '🇨🇭' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'US', name: 'United States',  flag: '🇺🇸' },
].sort((a, b) => a.name.localeCompare(b.name));

// ─── Helper ───────────────────────────────────────────────────────────────────
const parseDays = (duration: string): number | null => {
  const m = duration.match(/\d+/);
  return m ? parseInt(m[0]) : null;
};

// ═════════════════════════════════════════════════════════════════════════════
const BookingForm: React.FC<BookingFormProps> = ({
  packageName, packagePrice, packageDuration,
}) => {
  const [isSubmitting,    setIsSubmitting]    = useState(false);
  const [isSubmitted,     setIsSubmitted]     = useState(false);
  const [countrySearch,   setCountrySearch]   = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleId>('wagon-r');
  const [selectedHotel,   setSelectedHotel]   = useState<HotelId>('budget');
  const [appliedPromo,    setAppliedPromo]    = useState<{
    code: string; discount: number; type: string; description: string;
  } | null>(null);
  const [isCheckingPromo, setIsCheckingPromo] = useState(false);
  const { toast } = useToast();

  const days        = parseDays(packageDuration);
  const activeTier  = VEHICLE_TIERS.find(t => t.id === selectedVehicle)!;
  const activeHotel = HOTEL_TIERS.find(h => h.id === selectedHotel)!;

  const { register, handleSubmit, formState: { errors }, setValue, watch, reset, getValues } =
    useForm<BookingFormData>({
      resolver: zodResolver(bookingSchema),
      defaultValues: { passengers: 0, promoCode: '', phone: '', startDate: '' },
    });

  const watchedCountry   = watch('country');
  const watchedPromoCode = watch('promoCode');
  const watchedMessage = watch('message');
  const guard = useBotGuard();
  const watchedPassengers = watch('passengers');
  const filteredCountries = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  // ── discount ──────────────────────────────────────────────────────────────
  // A booking gets the group discount OR the promo code, whichever is larger.
  // On a tie the group discount wins, so the customer's code stays unused.
  const groupDiscount = getGroupDiscount(Number(watchedPassengers) || 0);
  const groupPercent  = groupDiscount?.percent ?? 0;
  const promoPercent  = appliedPromo?.discount ?? 0;
  const activeDiscount: { percent: number; source: 'group' | 'promo'; label: string } | null =
    groupDiscount && groupPercent >= promoPercent
      ? { percent: groupPercent, source: 'group', label: `${groupDiscount.label} discount` }
      : appliedPromo
        ? { percent: promoPercent, source: 'promo', label: `Promo code ${appliedPromo.code}` }
        : null;

  const applyDiscount = (amount: number): number =>
    activeDiscount ? Math.round(amount * (1 - activeDiscount.percent / 100)) : amount;

  const discountSummary = !activeDiscount
    ? 'None'
    : activeDiscount.source === 'group' && appliedPromo
      ? `${activeDiscount.label}, ${activeDiscount.percent}% off (promo ${appliedPromo.code} not combined)`
      : activeDiscount.source === 'promo' && groupDiscount
        ? `${activeDiscount.label}, ${activeDiscount.percent}% off (larger than ${groupDiscount.label.toLowerCase()} discount)`
        : `${activeDiscount.label}, ${activeDiscount.percent}% off`;

  // ── selected vehicle / hotel totals ───────────────────────────────────────
  const activeTotal      = getTierTotal(activeTier.rate, days);
  const activeDiscounted = activeTotal && activeDiscount ? applyDiscount(activeTotal) : null;
  const activeFinal      = activeDiscounted ?? activeTotal;

  const hotelTotal      = getTierTotal(activeHotel.rate, days);
  const hotelDiscounted = hotelTotal && activeDiscount ? applyDiscount(hotelTotal) : null;
  const hotelFinal      = hotelDiscounted ?? hotelTotal;

  // ── combined package total (vehicle + hotel) ──────────────────────────────
  const combinedTotal      = days ? (activeTier.rate + activeHotel.rate) * days : null;
  const combinedDiscounted = combinedTotal && activeDiscount ? applyDiscount(combinedTotal) : null;
  const combinedFinal      = combinedDiscounted ?? combinedTotal;

  // ── promo handlers ────────────────────────────────────────────────────────
  // Codes are checked by the /api/check-promo server function, so the list of
  // valid codes is never sent to the browser.
  const handleApplyPromo = async () => {
    const code = getValues('promoCode')?.toUpperCase().trim();
    if (!code) {
      toast({ title: 'Promo Code Required', description: 'Please enter a promo code', variant: 'destructive' });
      return;
    }
    setIsCheckingPromo(true);
    try {
      const res = await fetch('/api/check-promo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const result: { valid?: boolean; code?: string; percent?: number } = await res.json().catch(() => ({}));
      if (result.valid && result.code && result.percent) {
        const description = `${result.percent}% off your booking`;
        setAppliedPromo({ code: result.code, discount: result.percent, type: 'percentage', description });
        toast({ title: '🎉 Promo Code Applied!', description });
      } else if (res.ok || res.status === 400) {
        setAppliedPromo(null);
        toast({ title: 'Invalid Promo Code', description: 'The promo code is not valid', variant: 'destructive' });
      } else {
        throw new Error(`check-promo responded ${res.status}`);
      }
    } catch (err) {
      console.error('Promo check failed:', err);
      toast({
        title: "We couldn't check that code",
        description: 'Please try again, or mention the code in Special Requests and we will apply it.',
        variant: 'destructive',
      });
    } finally {
      setIsCheckingPromo(false);
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setValue('promoCode', '');
    toast({ title: 'Promo Code Removed' });
  };

  // ── email payload ─────────────────────────────────────────────────────────
  const buildEmailParams = (
    data: BookingFormData,
    country: { name: string; flag: string },
  ) => {
    const now = new Date();

    // All 3 tiers with ✅ marker on selected one
    const allOptions = VEHICLE_TIERS.map(t => {
      const tot  = getTierTotal(t.rate, days);
      const disc = tot && activeDiscount ? applyDiscount(tot) : null;
      const mark = t.id === selectedVehicle ? ' ✅' : '';
      if (!tot) return `${t.emoji} ${t.label} ($${t.rate}/day): Custom quote${mark}`;
      return disc
        ? `${t.emoji} ${t.label} ($${t.rate}/day): $${tot} → $${disc}${mark}`
        : `${t.emoji} ${t.label} ($${t.rate}/day): $${tot}${mark}`;
    }).join('  |  ');

    // Single-line summary for selected vehicle
    const selectedSummary = (() => {
      if (!activeTotal) return `${activeTier.emoji} ${activeTier.label} — Custom quote`;
      const base = `${activeTier.emoji} ${activeTier.label} ($${activeTier.rate}/day × ${days} days) = $${activeTotal}`;
      return activeDiscounted
        ? `${base}  →  $${activeDiscounted} after ${activeDiscount!.percent}% discount`
        : base;
    })();

    // All 3 hotel tiers with ✅ marker on selected one
    const allHotelOptions = HOTEL_TIERS.map(h => {
      const tot  = getTierTotal(h.rate, days);
      const disc = tot && activeDiscount ? applyDiscount(tot) : null;
      const mark = h.id === selectedHotel ? ' ✅' : '';
      if (!tot) return `${h.emoji} ${h.label} ($${h.rate}/day): Custom quote${mark}`;
      return disc
        ? `${h.emoji} ${h.label} ($${h.rate}/day): $${tot} → $${disc}${mark}`
        : `${h.emoji} ${h.label} ($${h.rate}/day): $${tot}${mark}`;
    }).join('  |  ');

    // Single-line summary for selected hotel
    const selectedHotelSummary = (() => {
      if (!hotelTotal) return `${activeHotel.emoji} ${activeHotel.label} — Custom quote`;
      const base = `${activeHotel.emoji} ${activeHotel.label} ($${activeHotel.rate}/day × ${days} days) = $${hotelTotal}`;
      return hotelDiscounted
        ? `${base}  →  $${hotelDiscounted} after ${activeDiscount!.percent}% discount`
        : base;
    })();

    return {
      // ── package ──────────────────────────────────────────────────────────
      package_name:     packageName,
      package_duration: packageDuration,
      passengers:       data.passengers.toString(),

      // ── vehicle ──────────────────────────────────────────────────────────
      vehicle_selected: selectedSummary,
      vehicle_pricing:  allOptions,
      vehicle_name:    `${activeTier.emoji} ${activeTier.label}`,
      vehicle_rate:    `$${activeTier.rate}/day`,
      vehicle_total:   activeFinal ? `$${activeFinal}` : 'Custom quote',
      vehicle_original: activeTotal ? `$${activeTotal}` : 'Custom quote',

      // ── hotel ────────────────────────────────────────────────────────────
      hotel_selected: selectedHotelSummary,
      hotel_pricing:  allHotelOptions,
      hotel_name:    `${activeHotel.emoji} ${activeHotel.label}`,
      hotel_rate:    `$${activeHotel.rate}/day`,
      hotel_total:   hotelFinal ? `$${hotelFinal}` : 'Custom quote',
      hotel_original: hotelTotal ? `$${hotelTotal}` : 'Custom quote',

      // ── final package price (vehicle + hotel) ───────────────────────────
      package_final_price:    combinedFinal ? `$${combinedFinal}` : 'Custom quote',
      package_original_price: combinedTotal ? `$${combinedTotal}` : 'Custom quote',

      // ── promo ─────────────────────────────────────────────────────────────
      promo_code:     appliedPromo?.code ?? 'None',
      promo_discount: activeDiscount
        ? `${activeDiscount.percent}% off — ${activeDiscount.label}`
        : 'None',
      group_discount: groupDiscount
        ? `${groupDiscount.label} (${data.passengers} passengers): ${groupDiscount.percent}% off`
        : 'None',

      // ── customer ──────────────────────────────────────────────────────────
      // These match the {{from_name}} / {{from_email}} / {{reply_to}} variables
      from_name:      data.name,
      from_email:     data.email,
      reply_to:       data.email,
      // FIX: aliases matching {{cust_name}} / {{cust_email}} / {{cust_reply_to}}
      // in the EmailJS templates — previously missing, causing blank fields
      cust_name:      data.name,
      cust_email:     data.email,
      cust_reply_to:  data.email,

      // ── location / message ────────────────────────────────────────────────
      booking_country:      country.name,
      booking_country_flag: country.flag,
      travel_date:          formatTravelDate(data.startDate),
      cust_phone:           data.phone?.trim() || 'Not provided',
      // Start date and phone are repeated inside the message so they reach
      // the inbox even if the EmailJS template has no variable for them.
      booking_message: [
        `Preferred start date: ${formatTravelDate(data.startDate)}`,
        `Phone / WhatsApp: ${data.phone?.trim() || 'Not provided'}`,
        `Discount applied: ${discountSummary}`,
        '',
        data.message?.trim() || 'No special requests',
      ].join('\n'),

      // ── time ─────────────────────────────────────────────────────────────
      booking_date: now.toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      }),
      booking_time: now.toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', hour12: true,
      }),
    };
  };

  // ── submit handlers ───────────────────────────────────────────────────────
  const handleEmailSubmit = async (data: BookingFormData) => {
    if (guard.isBot()) { setIsSubmitted(true); return; }
    setIsSubmitting(true);
    try {
      const country = COUNTRIES.find(c => c.code === data.country);
      if (!country) throw new Error('Select a valid country');

      const params = buildEmailParams(data, country);

      // Send booking notification email
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.BOOKING_TEMPLATE_ID,
        params,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      // Try auto-reply (don't fail the whole submission if this fails)
      try {
        await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID,
          params,
          EMAILJS_CONFIG.PUBLIC_KEY
        );
      } catch (replyErr: any) {
        console.warn('Auto-reply failed, but booking was successful:', replyErr);
      }

      setIsSubmitted(true);
      trackEvent('generate_lead', { method: 'email', form: 'package_booking', item_name: packageName });
      toast({ title: 'Booking Submitted!', description: "Confirmation sent. We'll contact you within 24 hours." });
      reset(); setAppliedPromo(null); setSelectedVehicle('wagon-r'); setSelectedHotel('budget');
    } catch (err) {
      // Full detail goes to the console for debugging; the visitor gets a plain
      // message and a route that still works.
      console.error('EmailJS Error:', err);
      toast({
        title: "We couldn't send your booking",
        description:
          'Something went wrong at our end. Please use the WhatsApp button instead, or email ceylonholidaytrip@gmail.com and we will reply shortly.',
        variant: 'destructive',
      });
    } finally { setIsSubmitting(false); }
  };

  const handleWhatsAppSubmit = async (data: BookingFormData) => {
    if (guard.isBot()) { setIsSubmitted(true); return; }
    setIsSubmitting(true);
    try {
      const country = COUNTRIES.find(c => c.code === data.country);
      if (!country) throw new Error('Select a valid country');

      const priceStr = (() => {
        if (!activeTotal) return 'Custom quote';
        return activeDiscounted
          ? `$${activeDiscounted} _(was $${activeTotal})_`
          : `$${activeTotal}`;
      })();

      const hotelPriceStr = (() => {
        if (!hotelTotal) return 'Custom quote';
        return hotelDiscounted
          ? `$${hotelDiscounted} _(was $${hotelTotal})_`
          : `$${hotelTotal}`;
      })();

      const finalPriceStr = (() => {
        if (!combinedTotal) return 'Custom quote';
        return combinedDiscounted
          ? `$${combinedDiscounted} _(was $${combinedTotal})_`
          : `$${combinedTotal}`;
      })();

      const promoLine = activeDiscount ? `🎟️ *Discount:* ${discountSummary}` : '';

      const msg = [
        `*📦 Booking — Ceylon Holiday Trip*`,
        ``,
        `*Package:*  ${packageName}`,
        `*Duration:* ${packageDuration}`,
        `*Start date:* ${formatTravelDate(data.startDate)}`,
        ``,
        `*🚗 Vehicle Selected:*`,
        `${activeTier.emoji} ${activeTier.label}  •  $${activeTier.rate}/day  •  ${priceStr}`,
        ``,
        `*🏨 Hotel Selected:*`,
        `${activeHotel.emoji} ${activeHotel.label}  •  $${activeHotel.rate}/day  •  ${hotelPriceStr}`,
        promoLine,
        ``,
        `*💰 Final Package Price:* ${finalPriceStr}`,
        ``,
        `*👤 Customer:*`,
        `Name:       ${data.name}`,
        `Email:      ${data.email}`,
        `Phone:      ${data.phone?.trim() || 'Not provided'}`,
        `Country:    ${country.flag} ${country.name}`,
        `Passengers: ${data.passengers}`,
        ``,
        `*💬 Message:*`,
        data.message?.trim() || 'No special requests',
      ].join('\n');

      // Encode the whole message: raw user input (name/email/message) must not
      // be spliced into the query string, or characters like & and # truncate
      // the text and inject extra query parameters.
      const waUrl = `https://wa.me/447460511586?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setIsSubmitted(true);
      trackEvent('generate_lead', { method: 'whatsapp', form: 'package_booking', item_name: packageName });
      toast({ title: 'Opening WhatsApp', description: 'Complete your booking via WhatsApp.' });
      reset(); setAppliedPromo(null); setSelectedVehicle('wagon-r'); setSelectedHotel('budget');
    } catch {
      toast({ title: 'Error', description: 'Something went wrong.', variant: 'destructive' });
    } finally { setIsSubmitting(false); }
  };

  // ── success ───────────────────────────────────────────────────────────────
  if (isSubmitted) {
    return (
      <Card className="border-2 border-green-200 shadow-lg">
        <CardContent className="pt-10 pb-10">
          <div className="text-center space-y-5">
            <div className="flex justify-center">
              <div className="rounded-full bg-green-100 p-4">
                <CheckCircle className="w-16 h-16 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-green-700">Booking Submitted!</h3>
            <p className="text-gray-600 max-w-sm mx-auto">
              Thank you for choosing <strong>{packageName}</strong>.
              Check your email for confirmation — we'll be in touch within 24 hours.
            </p>
            <Button onClick={() => setIsSubmitted(false)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl">
              Book Another Package
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // ── main form ─────────────────────────────────────────────────────────────
  return (
    <Card className="border-0 shadow-none rounded-none overflow-hidden">

      {/* ════ Header ════ */}
      <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 border-b pb-4 px-4 sm:px-6 pr-12">
        <CardTitle className="text-xl sm:text-2xl font-bold flex items-center text-gray-800">
          <User className="w-6 h-6 sm:w-7 sm:h-7 mr-2 sm:mr-3 shrink-0 text-blue-600" />
          Book {packageName}
        </CardTitle>

        <div className="mt-2 space-y-1 text-sm text-gray-600">
          <p><strong>Duration:</strong> {packageDuration}</p>

          {/* Live selected vehicle + hotel breakdown */}
          {(activeFinal || hotelFinal) && (
            <div className="flex flex-col gap-0.5">
              <span className="flex items-center gap-1.5">
                <span className="text-gray-500">{activeTier.emoji} {activeTier.label}:</span>
                <span className="font-semibold text-gray-800">{activeFinal ? <Money usd={activeFinal} /> : '—'}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-gray-500">{activeHotel.emoji} {activeHotel.label}:</span>
                <span className="font-semibold text-gray-800">{hotelFinal ? <Money usd={hotelFinal} /> : '—'}</span>
              </span>
            </div>
          )}

          {/* Live final package price */}
          {combinedFinal && (
            <div className="flex items-center gap-2 flex-wrap pt-1">
              <span className="text-gray-500">Final package price:</span>
              {combinedDiscounted ? (
                <>
                  <span className="line-through text-gray-400 text-sm"><Money usd={combinedTotal ?? 0} /></span>
                  <span className="text-green-600 font-extrabold text-lg"><Money usd={combinedDiscounted ?? 0} /></span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                    {activeDiscount!.percent}% off
                  </span>
                </>
              ) : (
                <span className="text-blue-700 font-extrabold text-lg"><Money usd={combinedFinal ?? 0} /></span>
              )}
            </div>
          )}

          {activeDiscount && (
            <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2" aria-live="polite">
              <p className="text-green-800 text-sm font-semibold">
                🎉 {activeDiscount.percent}% off — {activeDiscount.label}
              </p>
              {groupDiscount && appliedPromo && (
                <p className="text-green-800 text-xs mt-0.5">
                  Best available discount applied. Group and promo discounts are not combined.
                </p>
              )}
            </div>
          )}
        </div>
      </CardHeader>

      {/* ════ Body — the dialog owns the scrolling ════ */}
      <div>
        <CardContent className="relative pt-5 sm:pt-6 px-4 sm:px-6">
          {guard.trap}
          <div className="space-y-5 sm:space-y-6">

            {/* ════ Vehicle Selector ════ */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p id="booking-vehicle-label" className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-blue-600" />
                  Select Vehicle *
                </p>
                {days && (
                  <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                    Total for {packageDuration}
                  </span>
                )}
              </div>

              <div role="group" aria-labelledby="booking-vehicle-label" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {VEHICLE_TIERS.map(tier => {
                  const total      = getTierTotal(tier.rate, days);
                  const discounted = total && activeDiscount ? applyDiscount(total) : null;
                  const sel        = selectedVehicle === tier.id;
                  const c          = VEHICLE_COLORS[tier.id];

                  return (
                    <button
                      key={tier.id}
                      type="button"
                      aria-pressed={sel}
                      onClick={() => setSelectedVehicle(tier.id)}
                      className={[
                        'relative w-full rounded-xl border-2 transition-colors duration-200 cursor-pointer',
                        // phone: one row per option — sm+: original stacked card
                        'flex items-center gap-3 p-3 text-left',
                        'sm:flex-col sm:items-center sm:gap-1 sm:text-center',
                        c.border(sel), c.bg(sel),
                        sel ? 'shadow-lg' : 'shadow-sm',
                      ].join(' ')}
                    >
                      {/* emoji */}
                      <span className="text-3xl leading-none shrink-0 sm:mt-1">{tier.emoji}</span>

                      {/* name + meta */}
                      <span className="flex-1 min-w-0 sm:w-full sm:flex sm:flex-col sm:items-center sm:gap-1">
                        <span className={`block text-sm font-bold leading-tight ${c.price(sel)}`}>
                          {tier.label}
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-1.5 sm:mt-0 sm:flex-col sm:gap-1">
                          <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${c.badge}`}>
                            {tier.seats} seats
                          </span>
                          <span className={`text-xs ${c.rate(sel)}`}>{<Money usd={tier.rate} />}/day</span>
                        </span>
                      </span>

                      {/* ── TOTAL ── */}
                      <span className="shrink-0 text-right leading-tight sm:w-full sm:text-center sm:border-t sm:border-gray-100 sm:mt-1.5 sm:pt-1.5">
                        {total ? (
                          discounted ? (
                            <>
                              <span className="block text-xs line-through text-gray-400"><Money usd={total ?? 0} /></span>
                              <span className={`block text-lg font-extrabold ${c.price(sel)}`}><Money usd={discounted ?? 0} /></span>
                            </>
                          ) : (
                            <span className={`block text-lg font-extrabold ${c.price(sel)}`}><Money usd={total ?? 0} /></span>
                          )
                        ) : (
                          <span className="block text-xs text-gray-400 italic">Custom</span>
                        )}
                      </span>

                      {/* checkmark badge — inline on phone, pinned on the card at sm+ */}
                      <span
                        className={[
                          'w-5 h-5 rounded-full flex items-center justify-center shadow shrink-0',
                          c.check,
                          sel ? '' : 'invisible',
                          'sm:absolute sm:top-1.5 sm:right-1.5',
                        ].join(' ')}
                      >
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* breakdown note */}
              {days && (
                <p className="mt-2 text-xs text-gray-600 text-center">
                  Prices are per vehicle · total for {days} days
                </p>
              )}
            </div>

            {/* ════ Hotel Selector ════ */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p id="booking-hotel-label" className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
                  <Hotel className="w-4 h-4 text-blue-600" />
                  Select Hotel Type *
                </p>
                {days && (
                  <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                    Total for {packageDuration}
                  </span>
                )}
              </div>

              <div role="group" aria-labelledby="booking-hotel-label" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {HOTEL_TIERS.map(tier => {
                  const total      = getTierTotal(tier.rate, days);
                  const discounted = total && activeDiscount ? applyDiscount(total) : null;
                  const sel        = selectedHotel === tier.id;
                  const c          = HOTEL_COLORS[tier.id];

                  return (
                    <button
                      key={tier.id}
                      type="button"
                      aria-pressed={sel}
                      onClick={() => setSelectedHotel(tier.id)}
                      className={[
                        'relative w-full rounded-xl border-2 transition-colors duration-200 cursor-pointer',
                        'flex items-center gap-3 p-3 text-left',
                        'sm:flex-col sm:items-center sm:gap-1 sm:text-center',
                        c.border(sel), c.bg(sel),
                        sel ? 'shadow-lg' : 'shadow-sm',
                      ].join(' ')}
                    >
                      {/* emoji */}
                      <span className="text-3xl leading-none shrink-0 sm:mt-1">{tier.emoji}</span>

                      {/* name + meta */}
                      <span className="flex-1 min-w-0 sm:w-full sm:flex sm:flex-col sm:items-center sm:gap-1">
                        <span className={`block text-sm font-bold leading-tight ${c.price(sel)}`}>
                          {tier.label}
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-1.5 sm:mt-0 sm:flex-col sm:gap-1">
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${c.badge}`}>
                            {tier.description}
                          </span>
                          <span className={`text-xs ${c.rate(sel)}`}>{<Money usd={tier.rate} />}/day</span>
                        </span>
                      </span>

                      {/* ── TOTAL ── */}
                      <span className="shrink-0 text-right leading-tight sm:w-full sm:text-center sm:border-t sm:border-gray-100 sm:mt-1.5 sm:pt-1.5">
                        {total ? (
                          discounted ? (
                            <>
                              <span className="block text-xs line-through text-gray-400"><Money usd={total ?? 0} /></span>
                              <span className={`block text-lg font-extrabold ${c.price(sel)}`}><Money usd={discounted ?? 0} /></span>
                            </>
                          ) : (
                            <span className={`block text-lg font-extrabold ${c.price(sel)}`}><Money usd={total ?? 0} /></span>
                          )
                        ) : (
                          <span className="block text-xs text-gray-400 italic">Custom</span>
                        )}
                      </span>

                      {/* checkmark badge */}
                      <span
                        className={[
                          'w-5 h-5 rounded-full flex items-center justify-center shadow shrink-0',
                          c.check,
                          sel ? '' : 'invisible',
                          'sm:absolute sm:top-1.5 sm:right-1.5',
                        ].join(' ')}
                      >
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* breakdown note */}
              {days && (
                <p className="mt-2 text-xs text-gray-600 text-center">
                  Prices are per hotel type · total for {days} days
                </p>
              )}
            </div>

            {/* ════ Final Package Price ════ */}
            {combinedFinal && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Final Package Price</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-gray-600">
                    {activeTier.emoji} {activeTier.label} + {activeHotel.emoji} {activeHotel.label}
                  </span>
                  {combinedDiscounted ? (
                    <>
                      <span className="line-through text-gray-400 text-sm"><Money usd={combinedTotal ?? 0} /></span>
                      <span className="text-green-600 font-extrabold text-2xl"><Money usd={combinedDiscounted ?? 0} /></span>
                    </>
                  ) : (
                    <span className="text-blue-700 font-extrabold text-2xl"><Money usd={combinedFinal ?? 0} /></span>
                  )}
                </div>
                <p className="mt-2 text-[11px] text-gray-600 italic">
                  * Prices are indicative and may vary based on season, availability, and market rates at the time of booking.
                </p>
              </div>
            )}

            {/* ════ Name ════ */}
            <div>
              <label htmlFor="booking-name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <Input {...register('name')} id="booking-name" type="text" maxLength={100} placeholder="John Doe"
                  autoComplete="name" aria-invalid={!!errors.name}
                  className="pl-11 py-6 border-2 placeholder:text-gray-400" />
              </div>
              {errors.name && (
                <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />{errors.name.message}
                </p>
              )}
            </div>

            {/* ════ Email ════ */}
            <div>
              <label htmlFor="booking-email" className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <Input {...register('email')} id="booking-email" type="email" maxLength={254} placeholder="john@example.com"
                  autoComplete="email" inputMode="email" aria-invalid={!!errors.email}
                  className="pl-11 py-6 border-2 placeholder:text-gray-400" />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />{errors.email.message}
                </p>
              )}
            </div>

            {/* ════ Phone ════ */}
            <div>
              <label htmlFor="booking-phone" className="block text-sm font-semibold text-gray-700 mb-2">
                Phone / WhatsApp <span className="font-normal text-gray-600">(optional)</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <Input {...register('phone')} id="booking-phone" type="tel" maxLength={30} placeholder="+44 7000 000000"
                  autoComplete="tel" inputMode="tel" aria-invalid={!!errors.phone}
                  className="pl-11 py-6 border-2 placeholder:text-gray-400" />
              </div>
              {errors.phone && (
                <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />{errors.phone.message}
                </p>
              )}
            </div>

            {/* ════ Start date ════ */}
            <div>
              <label htmlFor="booking-start-date" className="block text-sm font-semibold text-gray-700 mb-2">Preferred Start Date *</label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <Input {...register('startDate')} id="booking-start-date" type="date" min={todayIso()}
                  aria-invalid={!!errors.startDate}
                  className="pl-11 py-6 border-2" />
              </div>
              {errors.startDate && (
                <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />{errors.startDate.message}
                </p>
              )}
            </div>

            {/* ════ Country ════ */}
            <div>
              <label htmlFor="booking-country" className="block text-sm font-semibold text-gray-700 mb-2">Country *</label>
              <Select onValueChange={v => setValue('country', v)}>
                <SelectTrigger id="booking-country" aria-invalid={!!errors.country} className="w-full py-6 border-2">
                  <div className="flex items-center">
                    {watchedCountry ? (
                      <>
                        <span className="text-2xl mr-3">{COUNTRIES.find(c => c.code === watchedCountry)?.flag}</span>
                        <span>{COUNTRIES.find(c => c.code === watchedCountry)?.name}</span>
                      </>
                    ) : (
                      <><Flag className="w-5 h-5 mr-2 text-gray-400" /><SelectValue placeholder="Select country" /></>
                    )}
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <div className="p-2">
                    <Input placeholder="Search..." aria-label="Search countries" value={countrySearch}
                      onChange={e => setCountrySearch(e.target.value)}
                      className="placeholder:text-gray-400" />
                  </div>
                  {filteredCountries.map(c => (
                    <SelectItem key={c.code} value={c.code}>
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{c.flag}</span>
                        <span>{c.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.country && (
                <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />{errors.country.message}
                </p>
              )}
            </div>

            {/* ════ Passengers ════ */}
            <div>
              <label htmlFor="booking-passengers" className="block text-sm font-semibold text-gray-700 mb-2">Passengers *</label>
              <div className="relative">
                <Users className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <Input {...register('passengers', { valueAsNumber: true })} id="booking-passengers"
                  type="number" min="1" max="20" placeholder="2" inputMode="numeric"
                  aria-invalid={!!errors.passengers}
                  className="pl-11 py-6 border-2 placeholder:text-gray-400" />
              </div>
              {errors.passengers && (
                <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />{errors.passengers.message}
                </p>
              )}
              {groupDiscount ? (
                <p className="mt-1.5 text-sm font-semibold text-green-700">
                  {groupDiscount.label} discount: {groupDiscount.percent}% off
                  {activeDiscount?.source === 'group' ? ' applied' : ' (your promo code is larger, so that applies instead)'}
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-gray-600">Travel together and save: {GROUP_DISCOUNT_SUMMARY}.</p>
              )}
            </div>

            {/* ════ Promo Code ════ */}
            <div>
              <label htmlFor="booking-promo" className="block text-sm font-semibold text-gray-700 mb-2">Promo Code</label>
              <div className="flex flex-col gap-2 sm:flex-row sm:space-x-2 sm:gap-0">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <Input {...register('promoCode')} id="booking-promo" type="text" placeholder="Enter promo code"
                    autoComplete="off"
                    className="pl-11 py-6 border-2 placeholder:text-gray-400"
                    disabled={!!appliedPromo} />
                </div>
                {!appliedPromo ? (
                  <Button type="button" onClick={handleApplyPromo}
                    disabled={isCheckingPromo || !watchedPromoCode}
                    className="w-full sm:w-auto py-6 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold px-5">
                    {isCheckingPromo
                      ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                      : 'Apply'}
                  </Button>
                ) : (
                  <Button type="button" onClick={handleRemovePromo} variant="outline"
                    className="w-full sm:w-auto py-6 border-red-300 text-red-600 hover:bg-red-50 font-bold px-5">
                    Remove
                  </Button>
                )}
              </div>
              {appliedPromo && activeDiscount?.source === 'group' && (
                <p className="mt-1.5 text-xs text-gray-600">
                  Your {groupDiscount!.label.toLowerCase()} discount ({groupPercent}%) is at least as large as this code ({promoPercent}%), so the group discount applies.
                </p>
              )}
              {!appliedPromo && (
                <p className="mt-1.5 text-xs text-gray-600">Have a promo code? Enter it above for a discount.</p>
              )}
            </div>

            {/* ════ Special Requests ════ */}
            <div>
              <label htmlFor="booking-message" className="block text-sm font-semibold text-gray-700 mb-2">Special Requests</label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <Textarea {...register('message')} id="booking-message" maxLength={2000} placeholder="Any special requirements..."
                  className="pl-11 min-h-[100px] border-2 resize-none placeholder:text-gray-400 text-base md:text-sm" />
              </div>
              <CharCount value={watchedMessage} max={2000} />
            </div>

            {/* ════ Submit buttons ════ */}
            <div className="grid md:grid-cols-2 gap-4 pt-2">
              <Button type="button" onClick={handleSubmit(handleEmailSubmit)} disabled={isSubmitting}
                className="w-full py-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105">
                {isSubmitting
                  ? <div className="flex items-center gap-2"><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" /><span>Sending...</span></div>
                  : <><Send className="w-5 h-5 mr-2" />Send via Email</>}
              </Button>
              <Button type="button" onClick={handleSubmit(handleWhatsAppSubmit)} disabled={isSubmitting}
                className="w-full py-6 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105">
                {isSubmitting
                  ? <div className="flex items-center gap-2"><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" /><span>Opening...</span></div>
                  : <><MessageCircle className="w-5 h-5 mr-2" />Send via WhatsApp</>}
              </Button>
            </div>

            <p className="text-xs text-gray-600 text-center pt-1">
              By submitting, you agree to our terms. We'll contact you within 24 hours.
            </p>
          </div>
        </CardContent>
      </div>
    </Card>
  );
};

export default BookingForm;