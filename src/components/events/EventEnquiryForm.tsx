import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from '@/lib/zod-setup';
import { phoneSchema } from '@/lib/phone';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle, MessageCircle, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useBotGuard } from '@/hooks/use-bot-guard';
import { trackEvent } from '@/lib/analytics';
import CharCount from '../CharCount';
import Money from '../currency/Money';
import { useMoneyText } from '../currency/currency-context';
import { EMAIL, WHATSAPP_URL } from '@/lib/contact';
import { estimateTotal, unitLabel, type EventOption, type EventSummary } from '@/lib/events';

const EMAILJS_CONFIG = {
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  BOOKING_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_BOOKING_TEMPLATE_ID,
  AUTO_REPLY_TEMPLATE_ID: import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID,
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const todayIso = () => new Date().toISOString().slice(0, 10);

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const fieldClass =
  'w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#b45309] focus:border-transparent';

type Props = { event: EventSummary; preselect?: { id: string; at: number } | null };

const EventEnquiryForm = ({ event, preselect }: Props) => {
  const { toast } = useToast();
  const [sending, setSending] = useState<'email' | 'whatsapp' | null>(null);
  const [sent, setSent] = useState(false);
  const guard = useBotGuard();
  const moneyText = useMoneyText();

  const schema = useMemo(
    () =>
      z
        .object({
          optionId: z.string().min(1, 'Please choose an option'),
          date: z.string().min(1, 'Please choose your preferred date')
            .refine((d) => d >= todayIso(), 'Date cannot be in the past'),
          people: z.number({ error: 'Please enter the number of participants' })
            .int().min(1, 'At least 1 participant').max(50, 'For more than 50 people, please contact us'),
          name: z.string().min(2, 'Name must be at least 2 characters').max(100),
          email: z.string().email('Please enter a valid email').max(254),
          phone: phoneSchema,
          message: z.string().max(2000).optional(),
        })
        .superRefine((data, ctx) => {
          const option = event.options.find((o) => o.id === data.optionId);
          if (option?.minPeople && data.people < option.minPeople) {
            ctx.addIssue({
              code: 'custom',
              path: ['people'],
              message: `This programme needs at least ${option.minPeople} participants`,
            });
          }
        }),
    [event.options],
  );
  type FormData = z.infer<typeof schema>;

  const { register, handleSubmit, watch, reset, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      optionId: event.options.length === 1 ? event.options[0].id : '',
      date: '',
      people: 0,
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  // A "Choose" button elsewhere on the page picks the option here
  useEffect(() => {
    if (!preselect) return;
    setSent(false);
    setValue('optionId', preselect.id, { shouldValidate: true });
  }, [preselect, setValue]);

  const option = event.options.find((o) => o.id === watch('optionId'));
  const people = Number(watch('people')) || 0;
  const estimate = option ? estimateTotal(option, people) : null;

  const groups = useMemo(() => {
    const map = new Map<string, EventOption[]>();
    event.options.forEach((o) => map.set(o.group, [...(map.get(o.group) ?? []), o]));
    return [...map.entries()];
  }, [event.options]);
  const singleGroup = groups.length === 1;

  const describe = (data: FormData) => {
    const chosen = event.options.find((o) => o.id === data.optionId)!;
    const est = estimateTotal(chosen, data.people);
    return {
      chosen,
      optionText: `${chosen.group}: ${chosen.name}`,
      priceText: est ? `${chosen.priceFrom ? 'From ' : ''}$${est.total} (${est.breakdown})` : 'Price on request',
    };
  };

  const sendEmail = async (data: FormData) => {
    if (guard.isBot()) { setSent(true); return; }
    setSending('email');
    try {
      const { optionText, priceText } = describe(data);
      const now = new Date();
      const details = [
        `Event: ${event.title}`,
        `Option: ${optionText}`,
        `Preferred date: ${formatDate(data.date)}`,
        `Participants: ${data.people}`,
        `Estimated price: ${priceText}`,
        `Phone / WhatsApp: ${data.phone}`,
        '',
        data.message?.trim() || 'No message',
      ].join('\n');

      // Covers the variable names used by both existing booking flows, so the
      // shared EmailJS templates fill in whichever ones they reference.
      const params = {
        package_name: `${event.title} (${optionText})`,
        package_duration: event.duration,
        package_price: priceText,
        package_final_price: priceText,
        package_original_price: priceText,
        passengers: String(data.people),
        travel_date: formatDate(data.date),
        from_name: data.name,
        from_email: data.email,
        reply_to: data.email,
        cust_name: data.name,
        cust_email: data.email,
        cust_reply_to: data.email,
        cust_phone: data.phone,
        to_name: data.name,
        to_email: data.email,
        customer_name: data.name,
        customer_email: data.email,
        country: event.location,
        booking_country: event.location,
        message: details,
        booking_message: details,
        vehicle_selected: 'Not applicable',
        hotel_selected: 'Not applicable',
        promo_code: 'None',
        promo_discount: 'None',
        booking_date: now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        booking_time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
        submission_date: now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        submission_time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      };

      await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.BOOKING_TEMPLATE_ID, params, EMAILJS_CONFIG.PUBLIC_KEY);
      try {
        await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.AUTO_REPLY_TEMPLATE_ID, params, EMAILJS_CONFIG.PUBLIC_KEY);
      } catch (replyErr) {
        console.warn('Auto-reply failed, but the enquiry was sent:', replyErr);
      }
      setSent(true);
      trackEvent('generate_lead', { method: 'email', form: 'event_booking', item_name: event.title });
      reset();
    } catch (err) {
      console.error('EmailJS Error:', err);
      toast({
        title: "We couldn't send your request",
        description: `Something went wrong at our end. Please use WhatsApp instead, or email ${EMAIL} and we will reply shortly.`,
        variant: 'destructive',
      });
    } finally {
      setSending(null);
    }
  };

  const sendWhatsApp = (data: FormData) => {
    if (guard.isBot()) { setSent(true); return; }
    setSending('whatsapp');
    const { optionText, priceText } = describe(data);
    const msg = [
      `*🌿 Event booking request — Ceylon Holiday Trip*`,
      ``,
      `*Event:* ${event.title}`,
      `*Option:* ${optionText}`,
      `*Preferred date:* ${formatDate(data.date)}`,
      `*Participants:* ${data.people}`,
      `*Estimated price:* ${priceText}`,
      ``,
      `*Name:* ${data.name}`,
      `*Email:* ${data.email}`,
      `*Phone:* ${data.phone}`,
      ``,
      data.message?.trim() || 'No message',
    ].join('\n');
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setSending(null);
    setSent(true);
    trackEvent('generate_lead', { method: 'whatsapp', form: 'event_booking', item_name: event.title });
    reset();
  };

  if (sent) {
    return (
      <div className="text-center py-10" role="status">
        <CheckCircle className="w-14 h-14 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 font-poppins">Request sent</h3>
        <p className="text-gray-600 mt-2 max-w-md mx-auto">
          Thank you. We'll confirm availability and the final price within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 px-6 py-3 rounded-xl font-semibold text-[#b45309] border-2 border-[#b45309] hover:bg-amber-50"
        >
          Send another request
        </button>
      </div>
    );
  }

  const error = (msg?: string) =>
    msg ? (
      <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
        <AlertCircle className="w-4 h-4 shrink-0" />{msg}
      </p>
    ) : null;

  const id = (f: string) => `${event.slug}-${f}`;

  return (
    <form noValidate className="relative space-y-5" onSubmit={(e) => e.preventDefault()}>
      {guard.trap}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {event.options.length > 1 && (
          <div className="md:col-span-2">
            <label htmlFor={id('option')} className="block text-sm font-semibold text-gray-700 mb-2">Choose an option *</label>
            <select {...register('optionId')} id={id('option')} aria-invalid={!!errors.optionId} className={fieldClass}>
              <option value="">Select…</option>
              {groups.map(([group, opts]) =>
                singleGroup ? (
                  opts.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}{o.price !== null ? ` — ${o.priceFrom ? 'from ' : ''}${moneyText(o.price)} ${unitLabel(o)}` : ''}
                    </option>
                  ))
                ) : (
                  <optgroup key={group} label={group}>
                    {opts.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name}{o.price !== null ? ` — ${o.priceFrom ? 'from ' : ''}${moneyText(o.price)} ${unitLabel(o)}` : ''}
                      </option>
                    ))}
                  </optgroup>
                ),
              )}
            </select>
            {error(errors.optionId?.message)}
          </div>
        )}

        <div>
          <label htmlFor={id('date')} className="block text-sm font-semibold text-gray-700 mb-2">Preferred date *</label>
          <input {...register('date')} id={id('date')} type="date" min={todayIso()} aria-invalid={!!errors.date} className={fieldClass} />
          {error(errors.date?.message)}
        </div>

        <div>
          <label htmlFor={id('people')} className="block text-sm font-semibold text-gray-700 mb-2">Participants *</label>
          <input
            {...register('people', { valueAsNumber: true })}
            id={id('people')} type="number" min={1} max={50} inputMode="numeric"
            aria-invalid={!!errors.people} className={fieldClass}
          />
          {option?.minPeople && !errors.people && (
            <p className="mt-1.5 text-xs text-gray-600">Minimum {option.minPeople} participants.</p>
          )}
          {error(errors.people?.message)}
        </div>

        <div>
          <label htmlFor={id('name')} className="block text-sm font-semibold text-gray-700 mb-2">Full name *</label>
          <input {...register('name')} id={id('name')} type="text" maxLength={100} autoComplete="name" aria-invalid={!!errors.name} className={fieldClass} />
          {error(errors.name?.message)}
        </div>

        <div>
          <label htmlFor={id('email')} className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
          <input {...register('email')} id={id('email')} type="email" maxLength={254} autoComplete="email" inputMode="email" aria-invalid={!!errors.email} className={fieldClass} />
          {error(errors.email?.message)}
        </div>

        <div className="md:col-span-2">
          <label htmlFor={id('phone')} className="block text-sm font-semibold text-gray-700 mb-2">
            Phone / WhatsApp *
          </label>
          <input {...register('phone')} id={id('phone')} type="tel" maxLength={30} autoComplete="tel" inputMode="tel" placeholder="+44 7000 000000" aria-invalid={!!errors.phone} className={`${fieldClass} placeholder:text-gray-400`} />
          {error(errors.phone?.message)}
        </div>

        <div className="md:col-span-2">
          <label htmlFor={id('message')} className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
          <textarea
            {...register('message')} id={id('message')} rows={3} maxLength={2000}
            placeholder="Anything we should know? Need a place to stay? Tell us here."
            className={`${fieldClass} resize-none placeholder:text-gray-400`}
          />
          <CharCount value={watch('message')} max={2000} />
        </div>
      </div>

      <div className="rounded-xl border-2 border-amber-200 bg-amber-50 p-4" aria-live="polite">
        <p className="text-xs uppercase tracking-wider text-gray-600 mb-1">Estimated price</p>
        {!option ? (
          <p className="text-gray-700">Choose an option to see the price.</p>
        ) : option.price === null ? (
          <p className="text-lg font-bold text-gray-900">Price on request</p>
        ) : estimate ? (
          <p className="text-gray-700">
            {option.priceFrom && 'From '}<span className="text-2xl font-extrabold text-[#b45309]"><Money usd={estimate.total} /></span>
            <span className="ml-2 text-sm">{estimate.breakdown}</span>
          </p>
        ) : (
          <p className="text-gray-700">{option.priceFrom && 'From '}<Money usd={option.price} /> {unitLabel(option)}. Enter participants for a total.</p>
        )}
        <p className="mt-1 text-xs text-gray-600">We confirm availability and the final price when we reply.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <button
          type="button" disabled={!!sending} onClick={handleSubmit(sendEmail)}
          className="flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-[#b45309] to-[#dc2626] hover:from-[#dc2626] hover:to-[#b45309] shadow-lg transition-all disabled:opacity-60"
        >
          {sending === 'email'
            ? <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
            : <><Send className="w-5 h-5" />Send via Email</>}
        </button>
        <button
          type="button" disabled={!!sending} onClick={handleSubmit(sendWhatsApp)}
          className="flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white bg-[#128C7E] hover:bg-[#0f7a6e] shadow-lg transition-all disabled:opacity-60"
        >
          <MessageCircle className="w-5 h-5" />Send via WhatsApp
        </button>
      </div>
    </form>
  );
};

export default EventEnquiryForm;
