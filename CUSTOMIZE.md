# Make this starter yours — the Claude Code prompt

Fill in the five lines at the top, then paste the whole prompt into a Claude Code session opened in
this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this jewellery design and repair studio starter for my studio.

Studio name: <YOUR STUDIO NAME>
City and area: <CITY, AREA, STATE>
Time zone (IANA): <e.g. Australia/Melbourne>
Spelling: <Australian/British (jeweller, jewellery) or US (jeweler, jewelry)>
What I make and mend, in a few words: <e.g. engagement rings and remakes of family pieces, everyday repairs, a first-floor studio>

Follow CLAUDE.md (already loaded in this session — no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts — name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html — the studio name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts — rewrite every DEFAULT text for my studio, in my spelling: the wordmark,
   the line beside it and the initials; every section's struck word (one short word, up to 8
   letters); the kicker, place, headline, sentence, main button and second link; "What are you
   bringing in?" (heading, line, and the answers — each with the appointment it points to by name or
   a word from it, what to bring and what happens next); the fees' heading, line, the three "how a
   piece is priced" steps and the small print; the ring sizes (heading, text and the stick's marks —
   A to Z for Australia and the UK, numbers such as "3 4 5 6 7 8 9 10 11 12 13" for the US); how a
   commission comes together (steps and the booked line); the bench (my own words, what I take on and
   what I don't); the questions & policies (my real policies — cancellations, paying, stones and
   metal brought in); the booking heading and introduction; the visit note; the footer line and the
   search title and description.
   Keep field ids, types, limits and photos. Keep the sample photos (they stay labelled "Sample
   photo" until I upload my own).
   Keep the honesty rules: one booking is one appointment for one client (a couple counts as one) at
   my one studio; a piece is quoted after the appointment and made later — no online orders, no
   deposits, no prices for finished pieces, no making times promised; I don't value or appraise
   jewellery unless I tell you I do; drop-offs and collections are by appointment; no qualifications,
   memberships, gem-lab credentials, sourcing or recycled-metal claims, years at the bench, awards,
   press, reviews or testimonials unless I tell you they are true; no appointment lengths or fees
   written into the copy.
   Keep the copy SHORT — a sentence where the sample has one.
4. Only if 18-carat yellow clearly doesn't fit my brand (otherwise skip this step): change the default
   of brand.accent in src/content/site.ts (a LIGHT metal that keeps ink text at 4.5:1 — a rose gold,
   a pale platinum grey, a warm brass) and both colours in src/admin-theme.css (the light mode a
   darker tone with white text, the dark mode the metal itself with ink text). The paper and the slate
   band are part of the design and stay.

Do not change the layout, the booking flow, src/lib/engine.ts, src/lib/preset.ts,
src/lib/services.ts, src/lib/metal.ts, src/demo/, supabase/, booking-engine.lock.json or
package.json. Do not invent appointments, fees, opening hours or qualifications I haven't told you
about — appointments, fees and hours are set in the dashboard. When done, run npm run build and fix
any error, then show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US; set your own
  (AUD and en-AU for Australia) before you open bookings. Every fee on the page, in the booking sheet,
  in the emails and in the dashboard follows them.
- **Your appointments:** dashboard → Services. One booking is one appointment with you, for one client
  and one kind of appointment. The time shown is the time at the bench.
  - **Kinds.** The page reads each appointment's kind from the words in its name (then its
    description), in this order: *wedding band, band fitting, wedding ring* → **Bands**;
    *consultation, design, bespoke, commission, redesign, remake, heirloom, engagement, custom* →
    **Design**; *size, resize, sizing* → **Sizing**; *repair, assessment, chain, clasp, claw, re-tip,
    solder, restore, fix* → **Repair**; *clean, polish, check, inspect, care, refinish* → **Care**.
    Bands and Design are grouped as **Commission**, Sizing, Repair and Care as **Repair & care**;
    anything else is listed after them.
  - **Descriptions.** Keep them to one or two short sentences: the fee card shows the part before
    "Good for:" and the "Good for" line under it.
  - **Fees.** These are the APPOINTMENT's fee, never a piece's price. 0 is shown as *Free*; tick
    "Starting price" if the fee depends on the piece (it shows as "from …" with "The final price is
    confirmed at the bench before any work starts"); leave it empty for "Ask us". Nothing is paid
    online.
  - **Who it's for.** End a description with `Good for:` — `Good for: a ring that is too tight or too
    loose`. Describe a situation, never a promised result.
- **What are you bringing in?:** Website → that section. Each answer names an appointment by its exact
  name or a word from it ("Resizing"); the job ticket shows that appointment's live length and fee and
  a Book button that writes "Bringing in: …" into the booking note. An answer whose appointment you no
  longer offer keeps its words and shows no Book button.
- **Ring sizes:** Website → Fees → *Size marks*: the marks on the stick, separated by spaces (up to
  30). Leave the heading and text empty to hide the whole aside.
- **The metal:** Website → Brand → *Metal colour*. Choose a light colour; the page computes a darker
  tone for small text on paper and a lighter one for the slate band, so every metal stays readable.
- **Headings:** wrap a word or two in *asterisks* to set them in the metal colour.
- **Photos:** Website → each section. Use only your own photos. The "Sample photo" label disappears
  from each one you replace.
- **Online booking:** dashboard → Email & online booking, once email sending works (see BOOKING_ENGINE.md). Requests
  wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if
  you prefer.
