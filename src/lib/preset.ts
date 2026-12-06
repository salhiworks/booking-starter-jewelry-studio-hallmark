import type { Preset } from '@profitstudio/booking-engine';

/**
 * Ingot's own preset (INTEGRATION.md §5): the sample appointments, hours and policies preview mode
 * shows, and the starter set the dashboard offers an owner who has no services yet
 * (<BookingAdmin presets>). Prices are in Australian dollars, in cents.
 *
 * WHAT A BOOKING IS HERE. One booking = ONE appointment: a reserved block of the one jeweller's time
 * at the bench, for ONE client (a couple choosing rings together books as one), for one kind of
 * appointment, on the studio's one calendar, in person at the studio's fixed address. Its length is
 * the time at the bench; the buffer after it is for writing up the job ticket and clearing the bench.
 *
 * WHAT A PRICE IS HERE. The engine has one price per service: the price of THAT appointment, paid at
 * the studio — never online, no deposits. Consultations, fittings and repair looks are free. A piece
 * (a ring, a remake, a repair) is NEVER priced or sold here: it is quoted in writing after the
 * appointment and made later, only if the client says yes. "Work from" (priceFrom) is the starting
 * price of a small job done after the appointment (resizing), confirmed before any work starts.
 *
 * Honest jewellery: no valuations or appraisals, no gem-lab or trade credentials, no ethical-sourcing
 * or recycled-metal claims, no awards, press, years or testimonials — unless the owner adds their own.
 * A description says what the appointment COVERS. It may end with "Good for: …" — who it usually
 * suits; the website shows it as its own line.
 *
 * The website reads each appointment's KIND (consult · bands · sizing · repair · care) from its name
 * (src/lib/services.ts) — to group the fee card and the booking sheet and to label each appointment.
 */
export const sitePreset = {
  id: 'jewelry-studio',
  label: 'Jewelry Design & Repair Studio',
  terminology: { customer: 'client', customers: 'clients', booking: 'appointment', bookings: 'appointments' },
  previewBusiness: {
    name: 'Sample Jewellery Studio',
    currency: 'AUD',
    locale: 'en-AU',
    contact: {
      email: 'hello@example.com',
      phone: '+61 3 5550 0100',
      address: '100 Example Street, Brunswick VIC',
    },
  },
  policies: {
    slotIntervalMinutes: 15,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // One jeweller, one bench: Tuesday to Saturday, a late Thursday for people who work, a short
  // Saturday; closed Sunday and Monday (bench days for making).
  workingHours: [
    { weekday: 2, start: '10:00', end: '17:30' },
    { weekday: 3, start: '10:00', end: '17:30' },
    { weekday: 4, start: '11:00', end: '19:00' },
    { weekday: 5, start: '10:00', end: '17:30' },
    { weekday: 6, start: '10:00', end: '15:00' },
  ],
  services: [
    {
      name: 'Engagement Ring Consultation',
      description:
        'An hour at the bench: what you love, stones, metal and a budget, sketched as we talk. The ring is quoted in writing afterwards. Good for: designing a ring from scratch',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Heirloom Redesign Consultation',
      description:
        'Bring the family pieces: we look at what can be reused — stones and metal — and sketch what they could become. Quoted afterwards. Good for: remaking inherited jewellery',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Wedding Band Fitting',
      description:
        'Widths, profiles and finishes tried on the hand, and both of you measured with ring gauges. Good for: couples choosing bands together',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Ring Resizing',
      description:
        'Measured with ring gauges, the work explained and confirmed before it starts; collect the ring when it is ready. Good for: a ring that is too tight or too loose',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 6500,
      priceFrom: true,
    },
    {
      name: 'Repair Assessment',
      description:
        'Chains, clasps, claws, loose stones: we look at the piece with you and write a quote before any work starts. Good for: anything broken or worn',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Clean & Check',
      description:
        'Cleaned and polished while you wait, with claws, settings and clasps checked. Delicate stones are cleaned by hand. Good for: rings worn every day',
      durationMinutes: 30,
      bufferAfterMinutes: 10,
      priceCents: 4000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
