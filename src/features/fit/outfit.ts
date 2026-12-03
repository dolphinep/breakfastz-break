import { colors, type ColorId } from "@/config/colors";
import { priceOf, productBySlug, type Product } from "@/features/catalog/products";

/** A piece of a look in the colour it is photographed in. */
export type Piece = Product & { colour: ColorId };

/**
 * The fitting room: six looks of Aqua Splash photographed on four generated models (S, M, L, XL), each worn three
 * ways and with two hems (assets/gen/fit/run.py → public/fit/<form>/<look>-<wear>-<hem>.webp).
 * Everything is kept in the URL so a look can be sent.
 */
export type FormSize = "S" | "M" | "L" | "XL";
export type Wear = "out" | "half" | "in";
export type Hem = "full" | "roll";
export type LookId = "tonal" | "sand" | "knit" | "suit" | "work" | "pool";

export type Fit = { form: FormSize; look: LookId; wear: Wear; hem: Hem };

export const FORMS: { id: FormSize; label: string }[] = [
  { id: "S", label: "S" },
  { id: "M", label: "M" },
  { id: "L", label: "L" },
  { id: "XL", label: "XL" },
];
export const WEARS: { id: Wear; label: string }[] = [
  { id: "out", label: "Worn out" },
  { id: "half", label: "Front tuck" },
  { id: "in", label: "Tucked in" },
];

export type LookDef = { id: LookId; name: string; pieces: [slug: string, colour: ColorId][] };
export const LOOKS: LookDef[] = [
  { id: "tonal", name: "One colour", pieces: [["splash-tee", "aqua"], ["ebb-trousers", "aqua"]] },
  { id: "suit", name: "The coat on top", pieces: [["splash-tee", "aqua"], ["ebb-trousers", "aqua"], ["harbour-coat", "aqua"]] },
  { id: "sand", name: "Deep and sand", pieces: [["splash-tee", "deep"], ["drift-trousers", "sand"]] },
  { id: "knit", name: "Knit and pleats", pieces: [["ripple-knit", "aqua"], ["tide-pleat", "deep"]] },
  { id: "work", name: "Workwear", pieces: [["splash-tee", "deep"], ["pier-cargo", "deep"], ["current-jacket", "aqua"]] },
  { id: "pool", name: "By the pool", pieces: [["splash-tee", "aqua"], ["wave-shorts", "aqua"], ["tide-hoodie", "aqua"]] },
];

export const DEFAULT_FIT: Fit = { form: "M", look: "suit", wear: "half", hem: "full" };

const pick = <T extends string>(v: unknown, ok: readonly T[], d: T): T => (typeof v === "string" && (ok as readonly string[]).includes(v) ? (v as T) : d);

/** URL search → a valid fit (anything unknown falls back to the default). */
export function readFit(s: Record<string, unknown>): Fit {
  const look = pick(s.look, LOOKS.map((l) => l.id), DEFAULT_FIT.look);
  return {
    form: pick(s.form, ["S", "M", "L", "XL"], DEFAULT_FIT.form),
    look,
    wear: pick(s.wear, ["out", "half", "in"], DEFAULT_FIT.wear),
    hem: pick(s.hem, hemsFor(look).map((h) => h.id), DEFAULT_FIT.hem),
  };
}

export const lookOf = (id: LookId) => LOOKS.find((l) => l.id === id)!;
export const photoOf = (f: Fit) => `/fit/${f.form}/${f.look}-${f.wear}-${f.hem}.webp`;

/** Shorts have one hem only (a cuffed short read as socks in the photos). */
export const hemsFor = (look: LookId): { id: Hem; label: string }[] =>
  look === "pool" ? [{ id: "full", label: "Straight hem" }] : [{ id: "full", label: "Full length" }, { id: "roll", label: "Rolled twice" }];

/** The first look that has this piece, in this colour if one does (for "try it on" links from a product page). */
export const lookWith = (slug: string, colour?: ColorId) =>
  LOOKS.find((l) => l.pieces.some(([s, c]) => s === slug && c === colour)) ?? LOOKS.find((l) => l.pieces.some(([s]) => s === slug));

export function piecesOf(f: Fit): Piece[] {
  return lookOf(f.look).pieces.flatMap(([s, colour]) => {
    const p = productBySlug(s);
    return p ? [{ ...p, colour }] : [];
  });
}

/** The size to put in the bag for each piece on a model of this size. */
const WAIST: Record<FormSize, string> = { S: "28", M: "30", L: "32", XL: "34" };
export function sizeFor(p: Product, form: FormSize): string {
  if (p.sizes.length === 1) return p.sizes[0];
  if (p.category === "trousers") return WAIST[form];
  return p.sizes.includes(form) ? form : p.sizes[p.sizes.length - 1];
}

export const totalOf = (f: Fit) => piecesOf(f).reduce((a, p) => a + priceOf(p), 0);

/** One line on how the colours of the look work together. */
export function colourNote(f: Fit): { tones: ColorId[]; line: string } {
  const tones = [...new Set(piecesOf(f).map((p) => p.colour))];
  const has = (c: ColorId) => tones.includes(c);
  let line: string;
  if (tones.length === 1) line = `Tonal: ${colors[tones[0]].name} from head to toe, the way Aqua Splash is cut.`;
  else if (has("sand")) line = `${colors.deep.name} with the collection's one neutral, ${colors.sand.name}. Soft, and easy to wear every day.`;
  else if (has("aqua") && has("deep")) line = `Two tones of water: ${colors.aqua.name} next to ${colors.deep.name}. The dark piece gives the light one its edge.`;
  else line = tones.map((t) => colors[t].name).join(" with ") + ".";
  return { tones, line };
}
