/**
 * The owner's metal colour is LIGHT: it carries ink text on buttons (the editor refuses anything under
 * 4.5:1 against ink). Two derived tones keep every other use readable, whatever metal is chosen:
 *
 *   --accent-ink    the metal deepened (towards black) until small text in it reads at 4.6:1 on the
 *                   buff panel (#e3dfd5, the darkest pale surface) — bronze, for the default gold;
 *   --accent-light  the metal lightened (towards white) until small text in it reads at 4.6:1 on the
 *                   slate (#232e2c) — for marks, numbers and emphasis on the slate sections.
 *
 * Computed here rather than with color-mix() so the contrast is measured, not hoped for.
 */
type RGB = [number, number, number];

const PALE = '#e3dfd5';
const SLATE = '#232e2c';
const TARGET = 4.6;

function parse(hex: string): RGB | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
}

const lin = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = ([r, g, b]: RGB) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);

export function contrast(a: string, b: string): number {
  const x = parse(a);
  const y = parse(b);
  if (!x || !y) return 1;
  const [hi, lo] = [luminance(x), luminance(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}

const hex = (rgb: RGB) => `#${rgb.map((c) => Math.round(Math.min(255, Math.max(0, c))).toString(16).padStart(2, '0')).join('')}`;
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB;

/** The colour moved towards `to` in small steps until it reaches the target contrast against `on`. */
function towards(color: string, to: RGB, on: string): string {
  const rgb = parse(color);
  if (!rgb) return color;
  for (let t = 0; t <= 1.0001; t += 0.02) {
    const c = hex(mix(rgb, to, t));
    if (contrast(c, on) >= TARGET) return c;
  }
  return hex(to);
}

export function metalTones(accent: string): { ink: string; light: string } {
  return { ink: towards(accent, [0, 0, 0], PALE), light: towards(accent, [255, 255, 255], SLATE) };
}
