/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** True only in a Live Demo build (`vite --mode demo`). */
declare const __BOOKING_DEMO__: boolean;

/** The fontsource packages' CSS entries (side-effect imports). */
declare module '@fontsource/marcellus/latin-400.css';
declare module '@fontsource/marcellus/latin-ext-400.css';
declare module '@fontsource-variable/public-sans/wght.css';
