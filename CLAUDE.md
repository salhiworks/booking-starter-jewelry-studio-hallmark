# Jewelry Design & Repair Studio "Hallmark" Starter — project rules

A one-page booking website for a jewellery design and repair studio run by one jeweller who sees one
client at a time at one studio, shipped as **Ingot Jewellery Studio** (a fictional studio in
Brunswick, Melbourne — Australia/Melbourne, AUD, en-AU: an engagement ring consultation, an heirloom
redesign consultation, a wedding band fitting, ring resizing, a repair assessment and a clean & check
— one client and one appointment per booking, at the studio's fixed address) for the owner to make
their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes
it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`).
The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md` — the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` — the full contract. It wins on technical points.
- `DESIGN.md` — the visual system. `PHOTOS.md` — photo sources and licences.

## The Live Demo layer — leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace — edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser — the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received — we'll check the calendar and confirm the time shortly.",
  confirmed → "Your appointment is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'` — never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Fees are formatted by the engine in `business.currency` / `business.locale` (`formatMoney`, through
  `priceLabel` / `priceTerms`). Never hard-code a currency symbol, `AUD` or a locale in a component. A newly
  connected database starts at USD / en-US: the owner sets AUD / en-AU in the dashboard → Business.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What the engine does not do — never fake it

**One booking = one appointment: a reserved block of the one jeweller's time, for ONE client, for one
kind of appointment, on one calendar, at the studio's fixed address.** Its length is the time at the
bench; the buffer after it is the jeweller's notes and tidying. A couple choosing rings together is
one client and one booking. Appointment fees (most are free) are paid at the studio — never online,
no deposits. Requests wait for the jeweller (`autoConfirm: false` in the preset): the flow says
"request" until the jeweller confirms it in the dashboard; the owner may switch to instant
confirmation, and the flow then says "booked".

**An appointment, never a piece.** A ring, a remake, a band or a repair is **quoted after the
appointment, in writing, and made later** — the website never sells, orders, reserves or prices a
finished piece, never takes a deposit, never promises a making time or a finish date, and never shows
a "from $…" for a ring. The only prices on the page are the appointments' own fees from the engine
(Ring Resizing shows its engine price as "from", with the note that the final price is confirmed at
the bench before work starts). Booking text says so: "Booking reserves the time — never a piece."

**No valuations.** The studio never values or appraises jewellery (insurance, sale or probate) and
does not buy gold or jewellery; the bench section's *Not here* list and the first question say so.
Never add a valuation service, an "estimate your ring's worth" tool or any figure for what a piece is
worth.

**Drop-offs and collections are by appointment** — there is no walk-in counter, courier or postal
service on this site, and nothing is shipped. Never add opening-hours drop-off claims, postage,
tracking or a "send us your ring" flow.

**Kinds are read from names.** "Engagement Ring Consultation", "Heirloom Redesign Consultation",
"Wedding Band Fitting", "Ring Resizing", "Repair Assessment" and "Clean & Check" are ordinary engine
services; the website only reads their KIND (bands · consult · sizing · repair · care, in that test
order) from the words in the name (`src/lib/services.ts`) — to group the fee card and the booking
sheet (Commission · Repair & care), to order the page and to label each appointment. "What are you
bringing in?" links each answer to an appointment with `serviceFor` (the exact name, else a name
containing the owner's words from the start of a word, else the first appointment of the kind the
words name; with none, the ticket keeps its words but has no Book button). Its Book writes
`Bringing in: <the answer>` into the booking note.

**Nothing invented.** Never invent the jeweller's name, training, trade memberships, gem-lab or
gemmology credentials, hallmarking registrations, ethical-sourcing, recycled-metal or
conflict-free claims, years at the bench, awards, press, reviews or testimonials. The struck marks
are decoration (section words), never a claimed assay mark or maker's registration. The *Good for:*
line names a situation ("a ring that is too tight or too loose") — never an outcome. Every stock photo
is labelled "Sample photo" and never presented as the jeweller, the studio or a client's piece.

**Personal details.** The booking form asks for a name, an email and an optional phone number —
nothing else. The notes field is **Anything we should know (optional)** with the helper "For example
what you're bringing in, a date you're working towards, or your partner's first name if you're
coming together. Please don't include card details or other sensitive information." Never add a field
for ring sizes, budgets, card details, photos or uploads.

A new booking feature needs a new engine version — never custom database code or browser-side logic:

- several jewellers, rooms or benches; group workshops with capacities;
- online orders, deposits, quotes, invoices or any online payment;
- job tracking (repair status, ready-for-collection notices), pick-up slots tied to a job;
- linked or recurring bookings, packages or gift cards;
- client accounts, photo uploads or ring-size records.

## Where things live

| What | Where |
|---|---|
| Engine instance (preview: name, `Australia/Melbourne`, placeholder contact) | `src/lib/engine.ts` |
| This site's preset (sample appointments, hours, policies, AUD / en-AU; "clients"/"appointments") — also the dashboard's starter set | `src/lib/preset.ts` (`sitePreset`) |
| Kind from the name, its label (`KIND_LABEL`), page order (`indexOrder`), fee-card and booking-sheet groups (`kinds`), `serviceFor` (words → appointment), "Good for:" parsing, length and fee terms (`priceTerms`) | `src/lib/services.ts` |
| The metal colour's computed tones (`--accent-ink` on paper, `--accent-light` on slate) | `src/lib/metal.ts` |
| What the owner can edit (every text and photo — wordmark, descriptor, initials, every section's struck word, hero (kicker, place, headline, sentence, buttons, photo), the answers in *What are you bringing in?* (answer, appointment, bring, what happens, photo), the fees' words and steps, the ring-size stick's marks and its photo, how a commission comes together (steps, the booked line, photo), the bench (text, what it takes and declines, photo), questions & policies, booking words and the slip's label, visit note and photo, footer line, SEO, logo, metal colour) | `src/content/site.ts` (`defineSiteContent`) |
| Content store + brand → CSS variables (`--accent`, `--accent-ink`, `--accent-light`) | `src/lib/content.ts` |
| Design tokens — the ONLY file with raw colours, fonts, sizes, spacing (and the struck mark's cut) | `src/styles/tokens.css` |
| Base / page / booking styles (tokens only) | `src/styles/base.css`, `site.css`, `booking.css` (note: booking.css owns `.sheet` (the booking dialog), `.rail`, `.parts`, `.part`, `.pick`, `.time`, `.summary`, `.step-title` — the page uses its own names: `.struck`, `.facts`, `.fact`, `.answers`, `.answer`, `.ticket`, `.feecard`, `.feecol`, `.fee`, `.priced`, `.sizes`, `.steps`, `.bench__plan`, `.bench__register`, `.qa`, `.slip`, `.plate`, `.address-card`, `.hallmarks`) |
| Sections | `src/components/*.tsx` (Header, Hero `#top` (the headline across the plate, the stamp line of live facts with open now, the 21:9 photo strip), Bring `#bring` (the answers as a tab list + the job ticket), Fees `#fees` (the fee card, how a piece is priced, the ring-size stick), Made `#made`, Bench `#bench`, GoodToKnow `#questions`, BookingSection `#book`, Visit `#visit`, Footer (the hallmark row, then the name at reading size)); the struck mark `Struck.tsx`, the logo `Mark.tsx` (an ingot), emphasis `Emphasis.tsx`; scroll reveals `src/lib/reveal.ts` (`data-reveal`); the section list for header, phone menu and footer is `src/lib/nav.ts` |
| Booking sheet (a modal `<dialog>` at `#book`; Back/Esc/✕ close it) + the `#book` band | `src/App.tsx` (open/close + history, `startBooking(serviceId, note)`), `src/components/booking/BookingSheet.tsx`, `BookingSection.tsx`, `src/lib/dialog.ts` |
| Booking flow | `src/components/booking/` (BookingFlow = state + engine calls, root `#book-flow`; DayPicker, TimePicker, DetailsForm, CodeStep, Summary, Done) |
| "Open now" + hours changes | `src/lib/useOpening.ts`, `src/lib/hours.ts` |
| Photo variant map | `public/photos/`, `src/content/photoVariants.ts` (generated by `concepts/jewelry-studio-hallmark/photo-pipeline/photos.mjs`) |
| Content baked into `index.html` at build | `vite.config.ts` (`publishedSiteContent`) |

## Rules for future changes

- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved
  `src`/`alt`. Never rename or reuse a field id on a live site — add a new id. Appointments, fees,
  lengths, hours, the address, phone and email are NOT content: they come from the engine.
- `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Every Book button** calls `startBooking()` (App): it opens the sheet, or — while online booking is off,
  unconfigured or failing — leads to the `#book` section and its contact details. A fee line's, a fact's
  or a ticket's Book passes THAT service's engine id — never a stored price or id.
- **Lengths and fees:** always from the engine (`minutesLabel`, `durationLabel`, `priceLabel`, `priceTerms`).
  Never hard-code a service, length, fee, currency or id in copy (questions, answers and steps included).
- **Sample photos:** every photo carries a "Sample photo" label until the owner replaces that field
  (`ownerFields`). Never present a stock photograph as the jeweller, the studio or a client's piece.
- **Default photos:** add variants to `public/photos/` via the photo pipeline, keep the default `src`
  in `site.ts` equal to a key in `photoVariants.ts`, record the source in `PHOTOS.md`. If the
  first-screen default changes, update the `<link rel="preload">` in `index.html` (`imagesizes` must
  match `HERO_SIZES` in `src/components/Hero.tsx`).
- **Policies:** Questions shows a "Sample policies" label until the owner edits `faq.items`.
- **Copy:** short, calm, exact, in Australian English (jeweller, jewellery, colour) — a sentence where one
  will do. No "conflict-free", "ethically sourced", "certified", "master jeweller", "best prices",
  "lifetime guarantee", no pressure, no fake urgency, no invented scarcity, no price for a piece.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the
  `prefers-reduced-motion` path, every text/background pair at 4.5:1 (`contrast.mjs` in the concept
  folder). The metal is owner-editable and is a LIGHT colour that always carries ink text (the editor
  checks 4.5:1 against `#191e1d`): main buttons, the struck marks' fill, the facts' punches, the chosen
  answer, day and time. Small metal-coloured text on paper uses the computed `--accent-ink`, on slate
  the computed `--accent-light` (`src/lib/metal.ts` steps the owner's colour until it reads at 4.6:1).
  The paper and slate are fixed.
- **Composition (DESIGN.md):** pumice and buff paper, bench-paper cards, one slate band, one metal;
  Marcellus (no italic — emphasis is the metal colour) with Public Sans; the struck mark — a word in
  a cut-corner punch — as the one ornament, and photos in a thin bezel keyline; no loupe, microscope
  or gemstone-facet ornaments. Every section inside the one centred shell (`.shell`, `--page-max`).
  The first screen on wide screens is one screen tall and its main action always shows. Motion — the
  marks striking in, sections rising — is off under `prefers-reduced-motion`; never hide content
  without `html.js-reveal`.
- The public site stays one page (sections + in-page booking flow); no client-side path routes.

## Commands

```bash
npm run dev                              # http://localhost:5395 (preview mode without a backend)
npm run build                            # tsc -b && vite build (multi-page: / and /admin/)
npm run lint                             # oxlint (supabase/functions is ignored)
npm run dev:demo                         # the Live Demo: in-browser engine + dashboard, nothing sent
npm run build:demo                       # the public Live Demo build — never the production site
npx booking-engine doctor                # project check
npx booking-engine doctor --dist dist    # after a build: scans the output for secrets
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11 — only with the owner's go-ahead.
