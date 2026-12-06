import { formatMoney } from '@profitstudio/booking-engine';
import type { Service } from '@profitstudio/booking-engine';

/**
 * The studio's appointments. The engine (2.0.1) has no service categories and no per-service metadata,
 * and a service's id is a database UUID this site cannot know when it is built — so everything is read
 * from the service's own engine data:
 *
 *   1. its KIND (consult · bands · sizing · repair · care), from its NAME, else its description, else
 *      "other" — it groups the fee card and the booking sheet, labels each appointment, and lets "What
 *      are you bringing in?" point at an appointment by kind;
 *   2. who it is GOOD FOR: the part after "Good for:" in the description;
 *   3. its LENGTH: the time at the bench; its PRICE: the price of THAT appointment, paid at the studio —
 *      never online, never a deposit, never the price of a piece.
 *
 * The site never invents an appointment: an owner who renames, removes or adds services sees exactly
 * the engine's list.
 */
export type SessionKind = 'consult' | 'bands' | 'sizing' | 'repair' | 'care' | 'other';

/** Checked in this order: "Wedding Band Fitting" is bands before anything else; "Repair" before "check". */
const KINDS: { id: Exclude<SessionKind, 'other'>; test: RegExp }[] = [
  { id: 'bands', test: /\b(wedding bands?|bands?|band fitting|wedding rings?)\b/i },
  { id: 'consult', test: /\b(consult\w*|design\w*|bespoke|commission\w*|redesign|remak\w*|heirloom|engagement|custom)\b/i },
  { id: 'sizing', test: /\b(siz\w*|resiz\w*|ring size)\b/i },
  { id: 'repair', test: /\b(repairs?|assessment|chains?|clasps?|claws?|re-?tip\w*|solder\w*|restor\w*|fix\w*)\b/i },
  { id: 'care', test: /\b(clean\w*|polish\w*|check\w*|inspect\w*|care|refinish\w*)\b/i },
];

export const KIND_LABEL: Record<SessionKind, string> = {
  consult: 'Design',
  bands: 'Bands',
  sizing: 'Sizing',
  repair: 'Repair',
  care: 'Care',
  other: 'Appointment',
};

const norm = (s: string | null | undefined) => (s ?? '').trim().replace(/\s+/g, ' ');

function kindFromText(text: string): SessionKind | null {
  for (const k of KINDS) if (k.test.test(text)) return k.id;
  return null;
}

/** "Engagement Ring Consultation" → consult; "Ring Resizing" → sizing; "Gift Voucher" → other. */
export function kindOf(service: Pick<Service, 'name' | 'description'>): SessionKind {
  return kindFromText(service.name) ?? kindFromText(lead(service.description)) ?? 'other';
}

/**
 * The name without a bracketed aside ("Repair Assessment (chains · clasps)" → "Repair Assessment"), for
 * tight places. The full name stays in the fee card, the booking sheet, the summary and every email.
 */
export function shortName(name: string): string {
  const stripped = norm(
    name
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .replace(/\s*[—–\-·:|/(),&]+\s*$/g, '')
      .replace(/^\s*[—–\-·:|/(),&]+\s*/g, ''),
  );
  return stripped.length >= 3 ? stripped : norm(name);
}

/** The two columns of the fee card and the two groups of the booking sheet. */
export interface Kind {
  id: 'commission' | 'repair' | 'other';
  label: string;
  services: Service[];
}

const COMMISSION: SessionKind[] = ['consult', 'bands'];
const BENCH: SessionKind[] = ['sizing', 'repair', 'care'];

export function kinds(services: readonly Service[]): Kind[] {
  const list = indexOrder(services);
  const groups: Kind[] = [];
  const commission = list.filter((s) => COMMISSION.includes(kindOf(s)));
  const bench = list.filter((s) => BENCH.includes(kindOf(s)));
  const other = list.filter((s) => kindOf(s) === 'other');
  if (commission.length) groups.push({ id: 'commission', label: 'Commission', services: commission });
  if (bench.length) groups.push({ id: 'repair', label: 'Repair & care', services: bench });
  if (other.length) groups.push({ id: 'other', label: groups.length ? 'Also at the studio' : 'Appointments', services: other });
  return groups;
}

/** The services in page order: commissions first, then repair and care, then anything else — owner's order within. */
export function indexOrder(services: readonly Service[]): Service[] {
  const rank = (s: Service) => {
    const k = kindOf(s);
    return COMMISSION.includes(k) ? 0 : BENCH.includes(k) ? 1 : 2;
  };
  return services.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).map((x) => x.s);
}

/** The first service of a kind, in page order. */
export function firstOfKind(services: readonly Service[], kind: SessionKind): Service | null {
  return indexOrder(services).find((s) => kindOf(s) === kind) ?? null;
}

/** Lower-case words, accents and punctuation dropped: "Clean & Check" → "clean check". */
const words = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/**
 * The appointment the owner's words point at ("Ring Resizing", or just "Resizing"): 1. a service with
 * exactly that name; 2. a service whose name contains those words, from the start of a word; 3. the
 * first service of the kind those words name. Null when nothing matches — no Book button then.
 */
export function serviceFor(services: readonly Service[], sessionWords: string): Service | null {
  const want = words(sessionWords);
  if (!want) return null;
  const list = indexOrder(services);
  const exact = list.find((s) => words(s.name) === want);
  if (exact) return exact;
  const startOfWord = new RegExp(`(^| )${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`);
  const partial = list.find((s) => startOfWord.test(words(s.name)));
  if (partial) return partial;
  const kind = kindFromText(sessionWords);
  return kind ? firstOfKind(list, kind) : null;
}

export interface Described {
  lead: string;
  /** "Designing a ring from scratch" — the part after "Good for:", or null. */
  goodFor: string | null;
}

const GOOD_FOR = /(?:^|[\s.])(?:good for|best for|ideal for)\s*:\s*/i;

function lead(description: string | null | undefined): string {
  return splitDescription(description).lead;
}

/** "…sketched as we talk. Good for: a ring from scratch" → { lead: "…sketched as we talk.", goodFor: "A ring from scratch" }. */
export function splitDescription(description: string | null | undefined): Described {
  const text = (description ?? '').trim();
  const m = GOOD_FOR.exec(text);
  if (!m) return { lead: text, goodFor: null };
  const raw = text.slice(m.index + m[0].length).trim().replace(/\.$/, '');
  return {
    lead: text.slice(0, m.index + (m[0].startsWith('.') ? 1 : 0)).trim(),
    goodFor: raw ? raw[0].toUpperCase() + raw.slice(1) : null,
  };
}

/** Kept for the shared booking flow: every appointment is at the studio, so there is no format to show. */
export function formatOf(_service: Pick<Service, 'description'>): { kind: 'studio'; label: string } | null {
  return null;
}

/** The booking sheet shows the appointment's full name. */
export function splitName(name: string): { base: string; size: string | null } {
  return { base: name, size: null };
}

export type Role = SessionKind;
export function roleOf(service: Pick<Service, 'name'>): Role {
  return kindOf({ name: service.name, description: null });
}

/** "45 min", "1 h 30 min", "2 h" — the appointment's length, straight from the engine. */
export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** "20 min", "60 min", "90 min", then "2 h". */
export function minutesLabel(minutes: number): string {
  return minutes <= 90 ? `${minutes} min` : durationLabel(minutes);
}

/** The same, for screen readers. */
export function durationSpoken(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${minutes} minutes`;
  const hours = `${h} hour${h > 1 ? 's' : ''}`;
  return m ? `${hours} ${m} minutes` : hours;
}

/** What the booking's LENGTH means: the time at the bench with the jeweller. */
export interface TimeTerms {
  role: Role;
  label: string;
  note: string | null;
}

export function timeTerms(service: Pick<Service, 'name' | 'description'>): TimeTerms {
  const role = kindOf(service);
  if (role === 'consult' || role === 'bands') return { role, label: 'At the bench', note: 'Talking, trying on and sketching — the piece is quoted afterwards' };
  if (role === 'sizing' || role === 'repair') return { role, label: 'At the bench', note: 'Looking at the piece with you — any work is done afterwards' };
  if (role === 'care') return { role, label: 'At the bench', note: 'Done while you wait' };
  return { role, label: 'At the bench', note: null };
}

type PriceInput = Pick<Service, 'priceCents' | 'priceFrom' | 'currency' | 'name' | 'description'>;

/** Whole dollars print without ".00" — "$65", not "$65.00". */
const money = (cents: number, currency: string, locale: string) => formatMoney(cents, currency, locale).replace(/([.,])00(?!\d)/, '');

/**
 * What the engine's price MEANS here — the price of THIS appointment, paid at the studio:
 *   free    → no charge (consultations, fittings, repair looks)
 *   from    → the starting price of small work done after the appointment (confirmed before it starts)
 *   fixed   → the appointment's price
 *   request → no price shown: ask the studio
 * Never the price of a ring, a remake or a repair: those are quoted in writing after the appointment.
 */
export interface PriceTerms {
  kind: 'free' | 'from' | 'fixed' | 'request';
  label: string;
  amount: string;
  note: string | null;
}

export function priceTerms(service: PriceInput, locale: string): PriceTerms {
  if (service.priceCents === null) return { kind: 'request', label: 'Fee', amount: 'Ask us', note: null };
  if (service.priceCents === 0) return { kind: 'free', label: 'Fee', amount: 'Free', note: 'No charge for the appointment' };
  const amount = money(service.priceCents, service.currency, locale);
  if (service.priceFrom) return { kind: 'from', label: 'Work from', amount, note: 'The final price is confirmed at the bench before any work starts' };
  return { kind: 'fixed', label: 'Fee', amount, note: null };
}

/** One line: "$40", "from $65", "Free", "Ask us". */
export function priceLabel(service: PriceInput, locale: string): string {
  const t = priceTerms(service, locale);
  if (t.kind === 'from') return `from ${t.amount}`;
  return t.amount;
}

/** The lowest priced service in a list, or null. */
export function cheapest(services: readonly Service[]): Service | null {
  const priced = services.filter((s) => s.priceCents !== null && s.priceCents > 0);
  priced.sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0));
  return priced[0] ?? null;
}
