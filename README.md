# Jewelry Design & Repair Studio Booking Website — "Hallmark" Starter

A finished, premium booking website for a jewellery studio run by one jeweller, one client at a
time, ready to make your own with Claude Code and publish on Hostinger. It ships as **Ingot
Jewellery Studio**, a fictional design and repair studio in Brunswick, Melbourne (Australia/Melbourne,
AUD, en-AU — the site is written in Australian English: *jeweller*, *jewellery*):

- a one-page website built like a **jeweller's bench and its paperwork**: every section is opened by
  a word *struck* into a small cut-corner metal punch, the way a hallmark is struck into a ring. A
  first screen — "Made, remade and mended *at one bench.*", **Book an appointment**, and live facts
  struck into a row of cartouches under a full-width headline (the free consultation and its length,
  the lowest priced appointment, open now), then the bench as a wide 21:9 strip; **what are you bringing in?** — six everyday answers (an
  engagement ring idea, a family piece, wedding bands, a ring that doesn't fit, something broken, a
  ring that's lost its shine), each filling in a **job ticket** with the appointment that fits, its
  live length and fee, what to bring and what happens next (Book writes "Bringing in: …" into the
  booking note); **appointments & fees** as a fee card in two columns (Commission · Repair & care),
  how a piece is priced, and a ring-size stick (A–Z); how a commission comes together, on slate;
  the bench as a plan with its legend — what the studio takes and what it doesn't; questions (sample
  policies, labelled); a booking slip with a tear-off stub; the hours on an engraved plate beside the
  address card; a footer opened by a row of hallmarks —
  from 320 px phones to ultrawide;
- online booking — **one appointment per booking** (one client — a couple counts as one — one kind of
  appointment, at the studio), a day and time, contact details and an optional note, and an emailed
  6-digit code; requests wait for the jeweller to confirm them;
- the owner dashboard at `/admin/` — appointments, services and fees, hours and closures, email
  health, and the website's own text, photos and metal colour.

The look — *Hallmark*: pumice and buff paper, bench-paper cards and a slate band; one 18-carat metal
(owner-editable) that always carries ink text, with its darker and lighter tones computed for the
page; Marcellus — an engraved, flared roman — with Public Sans; one ornament, the struck mark.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine)
**2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then confirm it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser — nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in
[`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your studio. Claude edits a short list of files
(name, city, words, colours) — the booking system, the dashboard and the layout stay as they are.

Appointments, fees, hours and contact details are **not** code: you set them in the dashboard once
the booking backend is connected. The page reads each appointment's kind from the words in its name
(consultation · band/fitting · resize/sizing · repair · clean/check — see `CUSTOMIZE.md`). The
answers in *What are you bringing in?*, the size marks on the ring-size stick, the hallmarks' words
and **your own photographs** are fields in the dashboard → Website. Each sample photo stays labelled
"Sample photo" until you replace it.

**Nothing is invented.** Qualifications, trade memberships, gem-lab credentials, sourcing or
recycled-metal claims, years at the bench, awards and press are yours to add only if they are true:
the starter claims none, and it never shows a review or a testimonial it doesn't have.

**A booking is one appointment at the studio.** The booking engine books single appointments on one
calendar — one jeweller, one client, one kind of appointment, at one address. A ring, a remake or a
repair is **quoted after the appointment and made later**: the site sells nothing, takes no orders or
deposits and prices no finished piece — only the appointment has a fee (most are free). The studio
does not value or appraise jewellery, and drop-offs and collections are by appointment. The engine
does not take payments or deposits, ship anything or schedule several jewellers (see *What the
engine does not do* in `CLAUDE.md`).

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you
exactly what is left for you to do (your dashboard login and the two email secrets). Full steps:
the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or
`node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in
Hostinger — the Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Fees show in the business's own currency and locale (AUD, en-AU here). Set both in the
dashboard → Business when you connect; the preview and the Live Demo read them from `src/lib/preset.ts`.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it
(Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The studio's name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and photos |
| `src/styles/tokens.css` | The design's colours, type, the struck mark and spacing (one file); `DESIGN.md` explains the system |
| `src/components/` | The website (`Hero` (headline and live facts), `Bring` (what are you bringing in? and the job ticket), `Fees` (the fee card and ring-size stick), `Made`, `Bench`, `GoodToKnow`, `Visit`…), the ornament pieces (`Struck.tsx` — the struck mark, `Mark.tsx` — the ingot logo, `Emphasis.tsx`) and the booking flow (`src/components/booking/`) |
| `src/lib/preset.ts` | The sample appointments and hours used by preview mode and offered in a new dashboard |
| `src/lib/services.ts` | How appointments find their kind (by the words in their names), how the page's answers find an appointment, "Good for:", lengths and fees |
| `src/lib/metal.ts` | The metal colour's darker (text on paper) and lighter (on slate) tones, computed for contrast |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data — used only by `dev:demo` / `build:demo`; a normal build contains none of it |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md` | The Pexels photos (Pexels License), credited file by file |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists — http://localhost:5395
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed — see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi).
Photographs and other third-party assets keep their own terms, listed in [`ASSETS.md`](ASSETS.md)
(the photographs file by file in [`PHOTOS.md`](PHOTOS.md)).
