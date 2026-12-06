import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the
 * website's own copy and photos: until the owner publishes, the page shows
 * exactly these. Appointments, fees, lengths, hours, the address, phone and
 * email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is
 * stored under it. Add a new id instead.
 *
 * This file is also imported by vite.config.ts (Node), so it imports nothing
 * local. Default photo `src` values are keys of src/content/photoVariants.ts.
 *
 * Hallmark: every section opens with a struck mark — a word or a few capitals
 * in a punch's cut-corner outline (`<section>.mark`), the way a hallmark is
 * struck into gold. The maker's mark (`brand.initials`) leads the row of marks
 * in the footer. Headings may wrap words in *asterisks*: those words are set
 * in the metal colour.
 *
 * Copy rules (CLAUDE.md): one jeweller, one client (a couple books as one),
 * one appointment per booking, in person at the studio. A piece — a ring, a
 * remake, a repair — is quoted in writing AFTER the appointment and made
 * later: no online orders, no deposits, no prices for finished pieces. No
 * valuations or appraisals; no invented credentials, gem-lab or trade
 * memberships, ethical-sourcing or recycled-metal claims, awards, press,
 * years in business, reviews or testimonials.
 */
const SAMPLE_HELP =
  'A “Sample photo” label stays on it until you replace it with your own photo — use only photos you took or have the right to use. Never present a stock photo as you, your work or a client.';

type Img = { src: string; alt: string; width: number; height: number };
const P = (name: string, alt: string): Img => ({ src: `/photos/${name}-800.webp`, alt, width: 800, height: 1000 });
const L = (name: string, alt: string): Img => ({ src: `/photos/${name}-960.webp`, alt, width: 960, height: 640 });
const EMPHASIS = 'Wrap a word or two in *asterisks* to set them in your metal colour.';
const LINES = 'One per line.';
const MARK = 'The struck mark that opens this section: one short word or a few capitals (BRING, FEES…). Leave empty to hide it.';

/** One section's struck mark. */
const mark = <S extends string>(section: S, word: string) =>
  ({ type: 'text', id: `${section}.mark` as `${S}.mark`, label: 'Struck mark', help: MARK, default: word, maxLength: 8 }) as const;

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo, your maker’s mark and the metal colour.',
      fields: [
        {
          type: 'text',
          id: 'brand.wordmark',
          label: 'Name',
          help: 'Shown beside the ingot mark in the header. One short word reads best.',
          default: 'Ingot',
          maxLength: 20,
          required: true,
        },
        { type: 'text', id: 'brand.descriptor', label: 'Line beside the name', help: 'Two or three words.', default: 'Jewellery studio', maxLength: 28 },
        {
          type: 'text',
          id: 'brand.initials',
          label: 'Maker’s mark',
          help: 'Your initials, as you would strike them into a piece — two or three capitals. They lead the row of marks in the footer.',
          default: 'IJ',
          maxLength: 3,
        },
        {
          type: 'image',
          id: 'brand.logo',
          label: 'Logo',
          help: 'Optional. A wide logo on a transparent background, drawn for a light background. It replaces the mark and name in the header.',
          default: null,
          aspectRatio: 4,
        },
        {
          type: 'color',
          id: 'brand.accent',
          label: 'Metal colour',
          help: 'The metal: every main button, the struck facts, the chosen answer, day and time. Buttons carry dark text, so pick a LIGHT metal — 18-carat yellow (the original), rose gold, white gold, a pale platinum. Deep colours are refused. Small text in this colour is deepened automatically so it stays readable.',
          default: '#c9a14a',
          contrastWith: '#191e1d',
          minContrast: 4.5,
        },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The headline, one sentence and the wide photograph under them. The stamped facts under the headline come from your Services.',
      fields: [
        { type: 'text', id: 'hero.kicker', label: 'What you do', default: 'Jewellery design & repair', maxLength: 44 },
        { type: 'text', id: 'hero.place', label: 'Where you are', default: 'Brunswick, Melbourne', maxLength: 40 },
        { type: 'text', id: 'hero.title', label: 'Headline', help: EMPHASIS, default: 'Made, remade and mended *at one bench.*', maxLength: 64, required: true },
        {
          type: 'longText',
          id: 'hero.lede',
          label: 'One sentence',
          default: 'Engagement and wedding rings designed with you, family pieces remade, and everyday jewellery resized and repaired — by appointment, in a small Brunswick studio.',
          maxLength: 170,
          rows: 2,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', default: 'Book an appointment', maxLength: 28, required: true },
        { type: 'text', id: 'hero.secondary', label: 'Second link', help: 'Leads to “What are you bringing in?”.', default: 'What are you bringing in?', maxLength: 32 },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Main photo (wide 21:9)',
          help: `Very wide (21:9), a strip across the page under the headline (a little narrower on phones, so keep the subject away from the far edges). You at the bench reads best. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/hero-bench-1440.webp',
            alt: 'A jeweller in a white blouse and dark apron, seen in profile at her bench, works a fine chain with pliers over the wooden bench peg under a strip light.',
            width: 1440,
            height: 617,
          },
          aspectRatio: 21 / 9,
        },
      ],
    },
    {
      id: 'bring',
      label: 'What are you bringing in?',
      description:
        'Visitors pick what they’re bringing and see a job ticket: the appointment that fits with its live length and fee, what to bring and what happens next. Each answer names one of your appointments (or a word from its name).',
      fields: [
        mark('bring', 'BRING'),
        { type: 'text', id: 'bring.title', label: 'Heading', help: EMPHASIS, default: 'What are you *bringing in?*', maxLength: 48, required: true },
        { type: 'text', id: 'bring.intro', label: 'Line under the heading', default: 'Pick the closest — the ticket shows which appointment to book and what to bring.', maxLength: 100 },
        {
          type: 'list',
          id: 'bring.items',
          label: 'Answers',
          help: 'Up to six. Book writes “Bringing in: …” and the answer into the booking note.',
          itemLabel: 'Answer',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'answer', label: 'What they’re bringing', default: '', maxLength: 40, required: true },
            { type: 'text', id: 'appointment', label: 'Appointment', help: 'The name of one of your appointments, or a word from it.', default: '', maxLength: 60, required: true },
            { type: 'text', id: 'bring', label: 'What to bring', default: '', maxLength: 140 },
            { type: 'text', id: 'happens', label: 'What happens', default: '', maxLength: 160 },
          ],
          default: [
            {
              answer: 'An idea for an engagement ring',
              appointment: 'Engagement Ring Consultation',
              bring: 'Pictures you’ve saved, a ring that fits the finger (or a good guess) and a budget you’re comfortable with.',
              happens: 'We talk it through and sketch together. A written quote follows — nothing is made until you say yes.',
            },
            {
              answer: 'A family piece to remake',
              appointment: 'Heirloom Redesign Consultation',
              bring: 'The pieces themselves — and tell us which ones must stay exactly as they are.',
              happens: 'We look at which stones and metal can be reused, sketch what they could become, then quote in writing.',
            },
            {
              answer: 'Wedding bands for two',
              appointment: 'Wedding Band Fitting',
              bring: 'Both of you, and the engagement ring if a band should sit beside it.',
              happens: 'You try widths and profiles on the hand and we measure both fingers. The bands are quoted afterwards.',
            },
            {
              answer: 'A ring that doesn’t fit',
              appointment: 'Ring Resizing',
              bring: 'The ring. Sizing a surprise? A ring that fits the right finger.',
              happens: 'We measure with ring gauges and confirm the price before any work starts. You collect the ring when it’s ready.',
            },
            {
              answer: 'Something broken',
              appointment: 'Repair Assessment',
              bring: 'The piece, and any loose parts or stones in a sealed bag.',
              happens: 'We look at it with you and write a quote. Nothing is repaired until you agree the price.',
            },
            {
              answer: 'A ring that’s lost its shine',
              appointment: 'Clean & Check',
              bring: 'The rings you wear every day.',
              happens: 'Cleaned and polished while you wait, with claws and settings checked. Anything that needs work is quoted first.',
            },
          ],
        },
        {
          type: 'image',
          id: 'bring.photo',
          label: 'Photo (square)',
          help: `Square, shown beside the heading on wide screens. A piece on the bench reads best. Remove it for text only. ${SAMPLE_HELP}`,
          default: { src: '/photos/bring-peg-800.webp', alt: 'Fingertips hold a rose-gold ring set with a row of small stones against the worn wooden peg of a jeweller’s bench.', width: 800, height: 800 },
          aspectRatio: 1,
        },
      ],
    },
    {
      id: 'fees',
      label: 'Appointments & fees',
      description:
        'The words around your appointments. Names, descriptions, lengths and fees are edited in Services — keep descriptions to a sentence or two. Pieces are never priced here: they are quoted after the appointment.',
      fields: [
        mark('fees', 'FEES'),
        { type: 'text', id: 'fees.title', label: 'Heading', help: EMPHASIS, default: 'Appointments *& fees.*', maxLength: 44, required: true },
        { type: 'text', id: 'fees.intro', label: 'Line under the heading', default: 'Consultations, fittings and repair looks cost nothing. Work is quoted before it starts.', maxLength: 110 },
        { type: 'text', id: 'fees.stepsTitle', label: 'Heading over the steps', default: 'How a piece is priced', maxLength: 40 },
        {
          type: 'list',
          id: 'fees.steps',
          label: 'Steps',
          help: 'Up to three, in order.',
          itemLabel: 'Step',
          maxItems: 3,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 32, required: true },
            { type: 'text', id: 'text', label: 'Sentence', default: '', maxLength: 130 },
          ],
          default: [
            { title: 'The appointment', text: 'Talking, sketching, measuring and looking. Booking reserves the time — never a piece.' },
            { title: 'A written quote', text: 'Design, materials, price and a making time, sent after the appointment. Take as long as you like.' },
            { title: 'At the bench', text: 'Only once you say yes. Work is paid at the studio, in person.' },
          ],
        },
        { type: 'text', id: 'fees.footnote', label: 'Small print', default: 'Appointment fees are paid at the studio by card or cash. Nothing is paid or ordered online.', maxLength: 140 },
      ],
    },
    {
      id: 'sizes',
      label: 'Ring sizes',
      description: 'A short note on ring sizes beside a photograph, under the fees.',
      fields: [
        { type: 'text', id: 'sizes.title', label: 'Heading', help: EMPHASIS, default: 'Sizes run *A to Z.*', maxLength: 40 },
        {
          type: 'longText',
          id: 'sizes.text',
          label: 'A few sentences',
          default: 'Australian ring sizes run from A to Z in half sizes. We measure with ring gauges at the appointment — fingers change through the day, so we check twice. Sizing a surprise? Bring a ring that fits the right finger.',
          maxLength: 260,
          rows: 3,
        },
        {
          type: 'text',
          id: 'sizes.stick',
          label: 'Size marks',
          help: 'The sizes struck along the ring-size stick, separated by spaces. Sized in numbers? 3 4 5 6 7 8 9 10 11 12 13. Leave empty to hide the stick.',
          default: 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z',
          maxLength: 80,
        },
        {
          type: 'image',
          id: 'sizes.photo',
          label: 'Photo (wide)',
          help: `Wide (3:2). Remove it for text only. ${SAMPLE_HELP}`,
          default: L('sizes-mandrel', 'Seen from above on a dark bench: a steel ring mandrel, a micrometer, red-handled pliers, a file and the wooden bench peg.'),
          aspectRatio: 3 / 2,
        },
      ],
    },
    {
      id: 'made',
      label: 'How a commission comes together',
      description: 'The steps of a commission beside a photograph. The first step is the one visitors book.',
      fields: [
        mark('made', 'MADE'),
        { type: 'text', id: 'made.title', label: 'Heading', help: EMPHASIS, default: 'How a commission *comes together.*', maxLength: 56, required: true },
        {
          type: 'list',
          id: 'made.items',
          label: 'Steps',
          help: 'Up to five, in order. The first carries “The part you book”.',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 32, required: true },
            { type: 'text', id: 'text', label: 'Sentence', default: '', maxLength: 140 },
          ],
          default: [
            { title: 'The consultation', text: 'Time at the bench: ideas, stones, metal and budget, with sketches as we talk.' },
            { title: 'Drawing & quote', text: 'A drawing and a written quote follow — design, materials, price and a making time.' },
            { title: 'At the bench', text: 'Only once you say yes, the piece is made here at the bench.' },
            { title: 'Fitting & collection', text: 'You try it on, any last adjustment is made, and you collect it from the studio — by appointment.' },
          ],
        },
        { type: 'text', id: 'made.booked', label: 'Tag on the first step', default: 'The part you book', maxLength: 24 },
        {
          type: 'text',
          id: 'made.reserve',
          label: 'What a booking reserves',
          default: 'Booking reserves the consultation — not a ring, metal or a making date.',
          maxLength: 120,
        },
        {
          type: 'image',
          id: 'made.photo',
          label: 'Photo (portrait 4:5)',
          help: `Portrait (4:5), beside the steps. Remove it for text only. ${SAMPLE_HELP}`,
          default: P('made-flame', 'A small crucible of metal glows orange on a scorched stand in a dim workshop.'),
          aspectRatio: 4 / 5,
        },
      ],
    },
    {
      id: 'bench',
      label: 'The bench',
      description: 'Who works here and what comes to the bench, beside a photograph of it.',
      fields: [
        mark('bench', 'BENCH'),
        { type: 'text', id: 'bench.title', label: 'Heading', help: EMPHASIS, default: 'Work that stays *on this bench.*', maxLength: 56, required: true },
        {
          type: 'longText',
          id: 'bench.text',
          label: 'A few sentences',
          help: 'In your own words. Add training, memberships or years only if they are true — the sample claims none.',
          default: 'A small studio up a flight of stairs on Sydney Road. One jeweller designs, makes and mends everything here, so you talk to the person who does the work.',
          maxLength: 260,
          rows: 3,
        },
        { type: 'text', id: 'bench.takesLabel', label: 'Heading: what you take', default: 'At the bench', maxLength: 28 },
        {
          type: 'longText',
          id: 'bench.takes',
          label: 'What comes to the bench',
          help: LINES,
          default: 'Engagement & wedding rings\nRemaking family pieces\nResizing\nChains, clasps & claws\nCleaning & checks',
          maxLength: 200,
          rows: 5,
        },
        { type: 'text', id: 'bench.declinesLabel', label: 'Heading: what you don’t take', default: 'Not here', maxLength: 28 },
        {
          type: 'longText',
          id: 'bench.declines',
          label: 'What doesn’t',
          help: `${LINES} Saying what you don’t do saves everyone a trip.`,
          default: 'Valuations & appraisals\nWatches & batteries\nBuying gold or jewellery',
          maxLength: 160,
          rows: 3,
        },
        {
          type: 'image',
          id: 'bench.photo',
          label: 'Photo (wide 2:1)',
          help: `Wide (2:1), above the list of what comes to the bench. Your bench reads best. ${SAMPLE_HELP}`,
          default: { src: '/photos/studio-wall-1440.webp', alt: 'Seen from above, a dark jeweller’s bench with burnishers standing in wooden holders, a saw frame, and a rack of pliers along the wall under a strip light.', width: 1440, height: 720 },
          aspectRatio: 2,
        },
      ],
    },
    {
      id: 'faq',
      label: 'Questions',
      description: 'Short answers and policies. Until you edit them they are labelled “Sample policies”.',
      fields: [
        mark('faq', 'ASK'),
        { type: 'text', id: 'faq.title', label: 'Heading', help: EMPHASIS, default: 'Before *you come up.*', maxLength: 44, required: true },
        {
          type: 'list',
          id: 'faq.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 400, rows: 3 },
          ],
          default: [
            { question: 'Can you value my jewellery?', answer: 'No — we don’t do valuations or appraisals, for insurance or for sale. An independent registered valuer can.' },
            { question: 'What does an engagement ring cost?', answer: 'It depends entirely on the design, the metal and the stones. Every piece is quoted in writing after the consultation, before anything is made.' },
            { question: 'Can I bring my own stones or gold?', answer: 'Often, yes. Bring them to the consultation and we’ll look at what can be reused.' },
            { question: 'How long does making take?', answer: 'It depends on the piece. The written quote gives you a making time before you decide.' },
            { question: 'Can we come as a couple?', answer: 'Of course. A booking is one appointment — bring whoever helps you choose.' },
            { question: 'Cancelling or paying?', answer: 'Please give 24 hours’ notice. Appointment fees are paid at the studio by card or cash, never online.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The closing booking slip and the top of the booking sheet.',
      fields: [
        mark('book', 'BOOK'),
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Bring it *to the bench.*', maxLength: 56, required: true },
        { type: 'text', id: 'book.intro', label: 'Line under the heading', default: 'A 6-digit code from your email completes it. No account, nothing to pay online.', maxLength: 120 },
        { type: 'text', id: 'book.slip', label: 'Label on the slip', help: 'A word or two across the top of the booking slip.', default: 'Booking slip', maxLength: 24 },
      ],
    },
    {
      id: 'visit',
      label: 'The studio address',
      description: 'Hours, address, phone and email come from your Business settings. Add how to find the studio.',
      fields: [
        mark('visit', 'VISIT'),
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Find *the studio.*', maxLength: 44, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Finding the studio',
          default: 'Up the stairs beside the frame shop, studio 4. Tram 19 stops outside; two-hour parking on the side streets. Drop-offs and collections by appointment, please.',
          maxLength: 240,
          rows: 3,
        },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photo (landscape 4:3)',
          help: `Landscape (4:3), across the top of the address card. Your studio or its door reads best. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/visit-lamp-960.webp',
            alt: 'A jeweller seen from behind works at her bench under a bright lamp, pliers racked on the wall in front of her.',
            width: 960,
            height: 720,
          },
          aspectRatio: 4 / 3,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line under the name', default: 'Jewellery designed, made and mended at one bench in Brunswick.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search & sharing',
      description: 'Search engines and link previews show new text after the website is next deployed.',
      fields: [
        {
          type: 'text',
          id: 'seo.title',
          label: 'Page title',
          help: 'Search engines and link previews show new text after the website is next deployed.',
          default: 'Ingot — jewellery design & repair in Brunswick, Melbourne',
          maxLength: 80,
          required: true,
        },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Page description',
          help: 'One or two sentences for search results. Updated after the next deploy.',
          default: 'A one-jeweller studio in Brunswick, Melbourne: engagement and wedding rings designed with you, heirloom remakes, resizing and repairs. Book an appointment online.',
          maxLength: 180,
          rows: 3,
          required: true,
        },
      ],
    },
  ],
});
