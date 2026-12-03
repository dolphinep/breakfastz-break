import { colors, type ColorId } from "@/config/colors";
import { priceOf, productBySlug, type Product } from "@/features/catalog/products";

/** The fitting room: a dress form in four sizes and the season's pieces drawn on it, all kept in the URL so a look can be sent. */
export type FormSize = "S" | "M" | "L" | "XL";
export type Wear = "out" | "in" | "half";
export type Hem = "full" | "cuff" | "roll";

export type Look = { form: FormSize; top: string; wear: Wear; layer: string; bottom: string; hem: Hem; cap: boolean };

export const FORMS: { id: FormSize; label: string }[] = [
  { id: "S", label: "S" },
  { id: "M", label: "M" },
  { id: "L", label: "L" },
  { id: "XL", label: "XL" },
];
export const WEARS: { id: Wear; label: string }[] = [
  { id: "out", label: "Worn out" },
  { id: "in", label: "Tucked in" },
  { id: "half", label: "Half tuck" },
];
export const HEMS: { id: Hem; label: string }[] = [
  { id: "full", label: "Full length" },
  { id: "cuff", label: "Cuffed once" },
  { id: "roll", label: "Rolled twice" },
];

/** What each piece is cut like on the form. */
export type TopCut = "tee" | "knit";
export type LayerCut = "overshirt" | "chore" | "blouson" | "hoodie" | "coat";
export type BottomCut = "tailored" | "pleat" | "cargo" | "wide" | "shorts";

export const TOPS: { slug: string; cut: TopCut }[] = [
  { slug: "splash-tee", cut: "tee" },
  { slug: "deep-tee", cut: "tee" },
  { slug: "ripple-knit", cut: "knit" },
];
export const LAYERS: { slug: string; cut: LayerCut }[] = [
  { slug: "shoreline-overshirt", cut: "overshirt" },
  { slug: "current-jacket", cut: "chore" },
  { slug: "bay-blouson", cut: "blouson" },
  { slug: "tide-hoodie", cut: "hoodie" },
  { slug: "harbour-coat", cut: "coat" },
];
export const BOTTOMS: { slug: string; cut: BottomCut }[] = [
  { slug: "ebb-trousers", cut: "tailored" },
  { slug: "tide-pleat", cut: "pleat" },
  { slug: "pier-cargo", cut: "cargo" },
  { slug: "drift-trousers", cut: "wide" },
  { slug: "wave-shorts", cut: "shorts" },
];

export const DEFAULT_LOOK: Look = { form: "M", top: "deep-tee", wear: "half", layer: "none", bottom: "ebb-trousers", hem: "cuff", cap: false };

const pick = <T extends string>(v: unknown, ok: readonly T[], d: T): T => (typeof v === "string" && (ok as readonly string[]).includes(v) ? (v as T) : d);

/** URL search → a valid look (anything unknown falls back to the default look). */
export function readLook(s: Record<string, unknown>): Look {
  return {
    form: pick(s.form, ["S", "M", "L", "XL"], DEFAULT_LOOK.form),
    top: pick(s.top, TOPS.map((x) => x.slug), DEFAULT_LOOK.top),
    wear: pick(s.wear, ["out", "in", "half"], DEFAULT_LOOK.wear),
    layer: pick(s.layer, ["none", ...LAYERS.map((x) => x.slug)], DEFAULT_LOOK.layer),
    bottom: pick(s.bottom, BOTTOMS.map((x) => x.slug), DEFAULT_LOOK.bottom),
    hem: pick(s.hem, ["full", "cuff", "roll"], DEFAULT_LOOK.hem),
    cap: s.cap === true || s.cap === "1" || s.cap === 1,
  };
}

/** The pieces a look is made of, in the order they go on. */
export function piecesOf(l: Look): Product[] {
  return [l.top, l.layer, l.bottom, l.cap ? "pool-cap" : "none"].map((s) => productBySlug(s)).filter((p): p is Product => !!p);
}

/** The size to put in the bag for each piece on a form of this size. */
const WAIST: Record<FormSize, string> = { S: "28", M: "30", L: "32", XL: "34" };
export function sizeFor(p: Product, form: FormSize): string {
  if (p.sizes.length === 1) return p.sizes[0];
  if (p.category === "trousers") return WAIST[form];
  return p.sizes.includes(form) ? form : p.sizes[p.sizes.length - 1];
}

export const totalOf = (l: Look) => piecesOf(l).reduce((a, p) => a + priceOf(p), 0);

/** One line on how the colours of the look work together. */
export function colourNote(l: Look): { tones: ColorId[]; line: string } {
  const tones = [...new Set(piecesOf(l).map((p) => p.color))];
  const has = (c: ColorId) => tones.includes(c);
  let line: string;
  if (tones.length === 1) line = `Tonal: ${colors[tones[0]].name} from head to toe, the way the season is cut.`;
  else if (has("sand")) line = `${colors.aqua.name} with the season's one neutral, ${colors.sand.name}. Soft, and easy to wear every day.`;
  else if (has("aqua") && has("deep")) line = `Two tones of water: ${colors.aqua.name} next to ${colors.deep.name}. The dark piece gives the light one its edge.`;
  else line = tones.map((t) => colors[t].name).join(" with ") + ".";
  return { tones, line };
}
