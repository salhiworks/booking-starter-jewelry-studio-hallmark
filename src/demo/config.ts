import type { DemoConfig } from './engine';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes — what is coming in, a partner's first name; never card
 * details, valuations or anything sensitive.
 */
export const demoConfig: DemoConfig = {
  id: 'jewelry-studio-hallmark',
  preset: sitePreset,
  business: {
    name: 'Ingot Jewellery Studio',
    timezone: 'Australia/Melbourne',
    email: 'hello@ingot-jewellery.example',
    phone: '+61 3 5550 0142',
    address: 'Studio 4, 210 Sydney Road, Brunswick VIC 3056',
  },
  ownerEmail: 'owner@ingot-jewellery.example',
  referencePrefix: 'IN',
  sampleNotes: [
    'Bringing in: an idea for an engagement ring. Oval stone, yellow gold — we’d like to come together (Sam).',
    'Bringing in: a family piece to remake. My grandmother’s ring, the band is worn thin.',
    'Bringing in: something broken. A chain bracelet with a clasp that won’t close.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Olivia Hart', email: 'olivia.hart@example.com', phone: '+61 3 5550 0112' },
    { name: 'Lachlan Reid', email: 'lachlan.reid@example.com', phone: '+61 3 5550 0126' },
    { name: 'Mei Chen', email: 'mei.chen@example.com', phone: '+61 3 5550 0133' },
    { name: 'Tom Okafor', email: 'tom.okafor@example.com', phone: '+61 3 5550 0148' },
    { name: 'Isla Murphy', email: 'isla.murphy@example.com', phone: '+61 3 5550 0150' },
    { name: 'Ari Papadopoulos', email: 'ari.papadopoulos@example.com', phone: '+61 3 5550 0161' },
    { name: 'Grace Nguyen', email: 'grace.nguyen@example.com', phone: '+61 3 5550 0174' },
    { name: 'Hamish Doyle', email: 'hamish.doyle@example.com', phone: '+61 3 5550 0187' },
    { name: 'Priya Shah', email: 'priya.shah@example.com', phone: '+61 3 5550 0195' },
    { name: 'Ruby Walsh', email: 'ruby.walsh@example.com', phone: '+61 3 5550 0109' },
  ],
};
