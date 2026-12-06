/**
 * This website's identity — the ONE place for its name, time zone and the
 * placeholder contact details shown in preview mode (`npm run dev` without
 * Supabase). Everything the owner manages (appointments, fees, hours, real
 * contact details, text and photos) lives in the dashboard at /admin/.
 */
export const SITE = {
  /** The business name. The dashboard's Business page overrides it once connected. */
  name: 'Ingot Jewellery Studio',
  /** IANA time zone of the business. */
  timezone: 'Australia/Melbourne',
  /** Fictional contact details for preview mode only (03 5550 xxxx is reserved for fiction in Australia). */
  previewContact: {
    email: 'hello@ingot-jewellery.example',
    phone: '+61 3 5550 0142',
    address: 'Studio 4, 210 Sydney Road, Brunswick VIC 3056',
  },
};
