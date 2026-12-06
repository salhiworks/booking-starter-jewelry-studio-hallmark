# Hallmark — the design system

**The idea.** A hallmark is the short row of marks struck into a piece of gold or silver: who made it,
and what it is. This site is one jeweller's bench and its marks — plain, exact, struck rather than
printed. Pale pumice pages like a swept bench, the slate-green of a workroom wall, one metal colour,
and every section opening with a small struck mark. It should read like a quiet, modern studio that
makes and mends things properly — not a glittering shop window.

Written before the build as the creative specification; kept true to what shipped.

## Colour (`src/styles/tokens.css`)

| Token | Value | Role |
|---|---|---|
| `--paper` (pumice) | `#efece5` | The reading pages — first screen, appointments & fees, the bench, the booking slip's band |
| `--paper-2` (buff) | `#e3dfd5` | Quieter panels — "What are you bringing in?", questions, visit |
| `--raised` (bench paper) | `#f9f8f4` | Job ticket, fee card, inputs, the booking sheet |
| `--slate` (workroom wall) | `#232e2c` | How a commission comes together, the hours plate, the sheet's header, the footer |
| `--ink` / `--ink-soft` / `--muted` | `#191e1d` / `#363d3b` / `#5b625f` | Text (14.3 · 9.4 · 5.3 : 1 on pumice) |
| `--accent` (18-carat) | `#c9a14a` | **Owner-editable.** The metal: every main button, the struck facts, the chosen answer, day and time, the marks on slate. A LIGHT metal colour that carries INK text (the editor checks any new colour at 4.5:1 against ink — 6.97:1 here). Never small text on the pale pages: there it is deepened to `--accent-ink` (bronze, `#755d2b` here — 4.70:1 on buff, 5.30:1 on pumice). On slate it becomes `--accent-light` (the metal itself here — 5.8:1). Both tones are COMPUTED from the owner's colour (`src/lib/metal.ts` steps it toward black or white until it reads at 4.6:1 on buff or slate), so a rose gold, a platinum grey or a pale brass all stay readable. |

## Type

- **Marcellus** — a flared, inscriptional Roman: it looks engraved, the way lettering is cut into
  metal. Headings, the struck marks, appointment names in the fee card, the studio's name in the footer. One
  weight, no italic: emphasis is the metal colour (bronze on pumice, gold on slate), never a slant.
- **Public Sans** (variable) — reading text, labels, figures and prices (tabular figures in the fee card).

Neither face is used by another starter in the collection.

## The one ornament: the struck mark

A hallmark punch's outline — a narrow cartouche with its four corners cut — with a word or a few
capitals struck into it. Each section opens with one (`BRING`, `FEES`, `MADE`, `BENCH`, `ASK`, `BOOK`,
`VISIT` — owner fields); the first screen's three live facts are struck into cartouches along its stamp line; the footer opens
with the maker's mark (the owner's initials) and the section marks in a row, as a hallmark runs along
a ring's shank. On pumice the mark is an inked outline; on slate it is struck in gold.
Decorative where it repeats text (`aria-hidden`); where it carries a fact, the fact is the text.

The logo mark is an ingot — a small cast bar seen from above — with one cut corner.

## Layout ideas

- **The job ticket.** A jeweller writes every piece that comes in on a ticket. The "What are you
  bringing in?" answer appears as one: ruled fields — *Appointment · At the bench · Fee · Bring ·
  What happens* — on bench paper, with Book at its foot.
- **The fee card.** Appointments & fees as a two-column card: *Commission* and *Repair & care*, each
  appointment a ruled line — name in Marcellus, its live length, its fee right-aligned in tabular
  figures, one line, Book. Under it "How a piece is priced" in three steps, and ring sizes A–Z beside
  the mandrel photograph.
- **Photographs set in a bezel.** Square-cut plates inside a fine inset keyline, as a stone sits in
  its bezel.

## Sections

1. **First screen (pumice) — an engraved plate** — the kicker (what · where) on a ruled line, then
   the headline *Made, remade and mended at one bench.* cut across the FULL width in Marcellus
   (`--text-plate`, height-aware), the last words in bronze. Under it the **stamp line** between a
   heavy rule and a hairline: the three live facts, each struck into its own cut-corner cartouche
   (ink outline, pumice face, the value struck solid in the metal) — the free ring consultation with
   its length, the lowest priced appointment with its name, open now. Then the sentence on the left
   and *Book an appointment* / *What are you bringing in?* on the right, and under everything the
   bench photograph as a wide **21:9 strip** (16:9 on phones). Phones: headline, actions, the stamps
   with today's status first, the sentence. The action and the status show without scrolling at
   every tested size (1280×720, 960×640, 390×844, 320×568…).
2. **What are you bringing in? (buff)** — six answers as a tab list (an idea for an engagement ring ·
   a family piece to remake · wedding bands for two · a ring that doesn't fit · something broken ·
   a ring that's lost its shine); the answer's job ticket with the appointment, its LIVE length and
   fee, what to bring and what happens; *Book this* writes "Bringing in: …" into the booking note.
   A square photograph of a ring on the bench peg beside the heading.
3. **Appointments & fees (pumice)** — the fee card, how a piece is priced, ring sizes A–Z.
4. **How a commission comes together (slate)** — four numbered steps; the first carries "The part
   you book"; a ruled box: the booking reserves the consultation, not a ring, metal or a making date.
   A tall photograph of the torch's flame beside them.
5. **The bench (pumice) — a plan with its legend** — *Work that stays on this bench.* and a few
   sentences on the left (sticky on wide screens); on the right a drawing sheet (bench paper, a fine
   ink border): the bench photograph (2:1) and under a double rule its legend, the REGISTER — what
   comes to the bench, each line numbered in a small ink stamp (01–05), and what doesn't
   (valuations, watches, buying gold), each marked with an open cross.
6. **Questions (buff)** — *Before you come up.* — six short answers, labelled "Sample policies"
   until edited.
7. **Booking (pumice) — the booking slip** — no photograph: a slip of bench paper with its label
   ("Booking slip", an owner field) over a heavy rule, the heading and one line, the three steps
   each numbered in a small struck stamp, and past a perforated edge (dashed, a notch punched at
   each end) the **tear-off stub**: the BOOK mark struck solid in the metal and *Choose an
   appointment*. While booking is off the slip has no stub and says how to book instead.
8. **Visit (buff) — the assay plate and the address card** — the hours engraved on a slate plate
   (an inset keyline, the days in Marcellus, today's line marked in the metal; still a semantic
   description list with "today" announced) beside an address card on bench paper: the studio's
   photograph across its top, then the name, address, phone, email, directions and how to find the
   stairs.
9. **Footer (slate)** — the hallmark row first, ruled out to both edges (the maker's mark solid in
   the metal, the section marks in gold outline), then the studio's name at reading size with the
   tagline and the action, the links and the contact. No oversized name.

## Motion

Marks are struck as they arrive (a short press: slightly large → in place); photographs rise into
their bezels; the ticket refills when the answer changes. All off under `prefers-reduced-motion`
(nothing is hidden without `html.js-reveal`).

## Layout rules

One centred shell (`--page-max: 100rem`). Breakpoints: 640, 960 (header nav, the height-aware first
screen, the fee card's two columns, the ticket beside the answers), 1200. 44 px targets; buttons are
rectangles with cut corners (the mark's outline), never pills. The booking sheet is a modal `<dialog>`
on bench paper with a slate header (full screen on phones).
