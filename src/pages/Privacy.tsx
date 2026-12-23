import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/shared-ui/PageHero';
import { useSeo } from '@/hooks/use-seo';
import { EMAIL, PHONE_DISPLAY } from '@/lib/contact';
import { analyticsEnabled, openCookieSettings } from '@/lib/analytics';

const LAST_UPDATED = '23 December 2026';

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-gray-200 pt-8">
    <h2 className="text-2xl font-bold font-poppins text-gray-900">{title}</h2>
    <div className="mt-4 space-y-4 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="space-y-2">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3">
        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b45309]" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Privacy = () => {
  useSeo({
    title: 'Privacy Policy | Ceylon Holiday Trip',
    description: 'How Ceylon Holiday Trip collects, uses and protects your personal information, and the choices you have about cookies.',
    path: '/privacy',
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="main">
        <PageHero
          eyebrow="Privacy"
          title="Privacy Policy"
          intro={<p>What we collect when you use this website, why, and the choices you have. Last updated {LAST_UPDATED}.</p>}
        />
        <div className="container mx-auto max-w-3xl px-4 py-14 space-y-10">
          <Block title="Who we are">
            <p>
              Ceylon Holiday Trip arranges private tours and events in Sri Lanka, with a team in the United Kingdom and in Sri Lanka.
              If you have any question about your information, contact us at{' '}
              <a href={`mailto:${EMAIL}`} className="font-semibold text-[#b45309] underline underline-offset-2">{EMAIL}</a> or on {PHONE_DISPLAY}.
            </p>
          </Block>

          <Block title="What we collect">
            <p>We only collect what you choose to send us, plus anonymous usage information if you allow analytics cookies:</p>
            <List
              items={[
                <><strong>Booking, event and trip-planning forms:</strong> your name, email address, phone number if given, country, preferred dates, number of travellers, the package or event options you pick, any promo code and your message.</>,
                <><strong>Contact form:</strong> your name, email address, phone number if given, subject and message.</>,
                <><strong>Analytics (only if you accept):</strong> which pages you visit, roughly where you are (country or city), your device and browser type, and actions such as pressing Book Now. This is collected by Google Analytics and is not linked to your name.</>,
              ]}
            />
          </Block>

          <Block title="How your details reach us">
            <List
              items={[
                <><strong>Send via Email:</strong> your form is delivered to our inbox by EmailJS, an email service, and you receive an automatic confirmation email.</>,
                <><strong>Send via WhatsApp:</strong> your WhatsApp app opens with the message filled in. It is only sent if you press send in WhatsApp, and WhatsApp's own privacy policy then applies.</>,
                <><strong>Promo codes</strong> are checked on our server and are not stored.</>,
              ]}
            />
          </Block>

          <Block title="How we use it">
            <List
              items={[
                'To reply to you, prepare a quote and arrange your trip or event.',
                'When you book, to share the details needed with the hotels, drivers and activity partners who provide your trip.',
                'With your consent, to understand how the website is used so we can improve it.',
              ]}
            />
            <p>We do not sell your information, and we do not use it for advertising.</p>
          </Block>

          <Block title="Cookies">
            <p>
              We only use analytics cookies, and only if you click <strong>Accept</strong> on the cookie banner. They are set by Google Analytics
              (names starting with <code className="rounded bg-gray-100 px-1">_ga</code>) and last up to two years. If you click <strong>Reject</strong>,
              Google Analytics is not loaded at all.
            </p>
            <p>
              We store your cookie choice in your browser so we don't ask on every page. You can change your mind at any time
              {analyticsEnabled() ? (
                <>
                  {' '}using{' '}
                  <button type="button" onClick={openCookieSettings} className="font-semibold text-[#b45309] underline underline-offset-2">
                    cookie settings
                  </button>
                  , which is also linked at the bottom of every page
                </>
              ) : null}
              .
            </p>
          </Block>

          <Block title="Who else handles your information">
            <List
              items={[
                'Vercel, which hosts this website and keeps short-term technical logs such as IP addresses for security.',
                'EmailJS, which delivers form emails to us.',
                'Google, for our email inbox and, if you accept cookies, Google Analytics.',
                'WhatsApp, if you choose to contact us that way.',
              ]}
            />
            <p>Some of these companies process data outside the UK. They use legal safeguards for international transfers.</p>
          </Block>

          <Block title="How long we keep it">
            <p>
              We keep enquiry and booking details for as long as we need them to handle your enquiry and trip, and afterwards only as long as required
              for our legal and accounting duties. Google Analytics data is kept for a limited period set in our account.
            </p>
          </Block>

          <Block title="Your rights">
            <p>Under UK data protection law (UK GDPR) you can ask us to:</p>
            <List
              items={[
                'give you a copy of the information we hold about you',
                'correct it or delete it',
                'stop using it, or withdraw consent you have given',
              ]}
            />
            <p>
              Email us at <a href={`mailto:${EMAIL}`} className="font-semibold text-[#b45309] underline underline-offset-2">{EMAIL}</a> and we'll reply within one month.
              If you're unhappy with how we handle your information, you can complain to the Information Commissioner's Office (ICO) at{' '}
              <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#b45309] underline underline-offset-2">ico.org.uk</a>.
            </p>
          </Block>

          <Block title="Changes to this policy">
            <p>If we change this policy, we'll update it on this page and change the date at the top.</p>
          </Block>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
