/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_EMAILJS_PUBLIC_KEY: string;
  readonly VITE_EMAILJS_BOOKING_TEMPLATE_ID: string;
  readonly VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID: string;
  readonly VITE_EMAILJS_SERVICE_ID: string;
  /** Google Analytics 4 measurement ID, e.g. G-ABC123XYZ. Optional. */
  readonly VITE_GA_MEASUREMENT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
