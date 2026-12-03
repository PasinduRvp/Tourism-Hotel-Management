/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_EMAILJS_PUBLIC_KEY: string;
  readonly VITE_EMAILJS_BOOKING_TEMPLATE_ID: string;
  readonly VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID: string;
  readonly VITE_EMAILJS_SERVICE_ID: string;
  readonly VITE_EMAILJS_CUSTOMIZE_SERVICE_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
