import { colors, type ColorId } from "@/config/colors";
import fields from "./fields.json";

export type Category = "jackets" | "trousers" | "tops" | "knit" | "swim" | "goods";

export const categories: { id: Category; label: string }[] = [
  { id: "jackets", label: "Jackets & coats" },
  { id: "trousers", label: "Trousers & shorts" },
  { id: "tops", label: "Tees & shirts" },
  { id: "knit", label: "Knitwear" },
  { id: "swim", label: "Swim" },
  { id: "goods", label: "Accessories" },
];

/**
 * BREAK makes clothes in short collections, each cut around a few colours. The newest is Aqua Splash; earlier
 * collections stay in the shop, marked down, until they sell out. (Sample brand history for the demo store.)
 */
export type CollectionId = "aqua" | "cloud" | "cocoa";
export type Collection = { id: CollectionId; name: string; when: string; line: string; colours: ColorId[]; current?: boolean };

export const collections: Collection[] = [
  { id: "aqua", name: "Aqua Splash", when: "Winter 2026", current: true, colours: ["aqua", "deep", "sand"],
    line: "Built around the colour of 2027: coats, trousers and knits in aqua, with Deep Water and Wet Sand to wear with it." },
  { id: "cloud", name: "Cloud", when: "Summer 2026", colours: ["cloud", "stone", "sage"],
    line: "Linen and light cotton in off-white, stone and sage, for the hot months." },
  { id: "cocoa", name: "Cocoa", when: "Winter 2025", colours: ["cocoa", "oat", "charcoal"],
    line: "Wool, corduroy and flannel in cocoa, oat and charcoal." },
];
export const collectionOf = (id: CollectionId) => collections.find((c) => c.id === id)!;
export const CURRENT = collections.find((c) => c.current)!;

export type Product = {
  slug: string;
  /** Swatch-style number printed under every tile, like a colour chip. */
  code: string;
  name: string;
  category: Category;
  collection: CollectionId;
  /** The colours it comes in; the first is the one shown by default. */
  colours: ColorId[];
  /** Tile field behind the flat lay. */
  tile: ColorId;
  price: number;
  /** Winter sale, percent off (sample data for the demo store). */
  sale?: number;
  fact: string;
  fabric: string;
  sizes: string[];
  description: string;
};

// Sample catalogue for the demo store: names, prices and fabrics are placeholders.
export const products: Product[] = [
  {
    slug: "harbour-coat",
    code: "BRK 27-01",
    name: "Harbour Coat",
    category: "jackets",
    collection: "aqua",
    colours: ["aqua", "deep"],
    tile: "paper",
    price: 6900,
    fact: "Wool melton, single breasted",
    fabric: "Recycled wool melton, fully lined",
    sizes: ["S", "M", "L", "XL"],
    description: "The long coat of Aqua Splash. Clean single-breasted front, dropped shoulder, cut to sit over a knit.",
  },
  {
    slug: "current-jacket",
    code: "BRK 27-02",
    name: "Current Chore Jacket",
    category: "jackets",
    collection: "aqua",
    colours: ["aqua", "sand"],
    tile: "sand",
    price: 3290,
    fact: "Cotton drill, horn buttons",
    fabric: "Heavy cotton drill, corozo buttons",
    sizes: ["S", "M", "L", "XL"],
    description: "Three patch pockets, a square body and a cloth that softens with every wash.",
  },
  {
    slug: "bay-blouson",
    code: "BRK 27-03",
    name: "Bay Blouson",
    category: "jackets",
    collection: "aqua",
    colours: ["deep", "aqua"],
    tile: "aqua",
    price: 3890,
    fact: "Technical cotton, cropped",
    fabric: "Water-repellent cotton blend",
    sizes: ["S", "M", "L", "XL"],
    description: "A cropped zip jacket in Deep Water, for evenings by the sea when the wind picks up.",
  },
  {
    slug: "tide-hoodie",
    code: "BRK 27-04",
    name: "Tide Zip Hoodie",
    category: "jackets",
    collection: "aqua",
    colours: ["aqua", "deep", "sand"],
    tile: "sand",
    price: 1890,
    fact: "Loopback fleece, two-way zip",
    fabric: "Cotton loopback fleece, 380 gsm",
    sizes: ["S", "M", "L", "XL"],
    description: "For the cold minute after you get out of the water. Two-way zip, deep pockets, hood that stays up in wind.",
  },
  {
    slug: "ebb-trousers",
    code: "BRK 27-05",
    name: "Ebb Tailored Trousers",
    category: "trousers",
    collection: "aqua",
    colours: ["aqua", "deep"],
    tile: "paper",
    price: 2890,
    fact: "Wool blend, pressed crease",
    fabric: "Tropical wool blend, half lined",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Straight leg, sharp crease, made to wear with the Harbour Coat as a suit of one colour.",
  },
  {
    slug: "tide-pleat",
    code: "BRK 27-06",
    name: "Tide Pleated Trousers",
    category: "trousers",
    collection: "aqua",
    colours: ["deep", "sand"],
    tile: "foam",
    price: 2690,
    sale: 20,
    fact: "Double pleat, wide leg",
    fabric: "Cotton gabardine",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Two deep pleats and a wide leg in Deep Water. The darkest piece of the collection.",
  },
  {
    slug: "pier-cargo",
    code: "BRK 27-07",
    name: "Pier Cargo Pants",
    category: "trousers",
    collection: "aqua",
    colours: ["deep", "sand"],
    tile: "sand",
    price: 2290,
    sale: 30,
    fact: "Relaxed, six pockets",
    fabric: "Cotton ripstop",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Relaxed cargo pants with flat pockets that keep the line clean.",
  },
  {
    slug: "drift-trousers",
    code: "BRK 27-08",
    name: "Drift Trousers",
    category: "trousers",
    collection: "aqua",
    colours: ["sand", "deep"],
    tile: "aqua",
    price: 1490,
    sale: 20,
    fact: "Wide leg, cotton twill",
    fabric: "Cotton twill, 280 gsm",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Wide, pleated, the colour of wet sand. The one neutral in Aqua Splash.",
  },
  {
    slug: "splash-tee",
    code: "BRK 27-09",
    name: "Splash Tee",
    category: "tops",
    collection: "aqua",
    colours: ["aqua", "deep", "sand"],
    tile: "foam",
    price: 690,
    fact: "240 gsm cotton, boxy",
    fabric: "100% cotton jersey, 240 gsm, garment dyed",
    sizes: ["S", "M", "L", "XL"],
    description: "The collection in one shirt. Heavy jersey, dropped shoulder, dyed after sewing so the colour sits deep in the seams.",
  },
  {
    slug: "shoreline-overshirt",
    code: "BRK 27-10",
    name: "Shoreline Overshirt",
    category: "tops",
    collection: "aqua",
    colours: ["aqua", "sand"],
    tile: "paper",
    price: 1590,
    fact: "Washed linen, two pockets",
    fabric: "100% linen, stone washed",
    sizes: ["S", "M", "L", "XL"],
    description: "A shirt you wear open over everything. Washed linen that creases the right way and dries in an hour.",
  },
  {
    slug: "ripple-knit",
    code: "BRK 27-11",
    name: "Ripple Knit",
    category: "knit",
    collection: "aqua",
    colours: ["aqua", "deep", "sand"],
    tile: "foam",
    price: 1790,
    fact: "Rib knit, cotton blend",
    fabric: "Cotton and recycled nylon, 5 gauge rib",
    sizes: ["S", "M", "L", "XL"],
    description: "Ribs that run like the lines a wave leaves on sand. Heavy enough for air-conditioned offices.",
  },
  {
    slug: "wave-shorts",
    code: "BRK 27-12",
    name: "Wave Shorts",
    category: "swim",
    collection: "aqua",
    colours: ["aqua", "deep"],
    tile: "sand",
    price: 890,
    sale: 20,
    fact: "Quick dry, mesh lined",
    fabric: "Recycled polyester, quick dry",
    sizes: ["S", "M", "L", "XL"],
    description: "Swim shorts that pass for walking shorts. Dries before you reach the café.",
  },
  {
    slug: "pool-cap",
    code: "BRK 27-13",
    name: "Pool Cap",
    category: "goods",
    collection: "aqua",
    colours: ["aqua", "deep", "sand"],
    tile: "paper",
    price: 590,
    fact: "Six panel, washed cotton",
    fabric: "Washed cotton twill, adjustable strap",
    sizes: ["One size"],
    description: "Soft crown, short brim, fades nicely in the sun.",
  },
  {
    slug: "low-tide-tote",
    code: "BRK 27-14",
    name: "Low Tide Tote",
    category: "goods",
    collection: "aqua",
    colours: ["sand", "deep"],
    tile: "foam",
    price: 490,
    sale: 20,
    fact: "Canvas, fits a towel",
    fabric: "12 oz cotton canvas",
    sizes: ["One size"],
    description: "Big enough for a towel, a book and the hoodie. In sand with aqua handles, or all in Deep Water.",
  },
  // ---------- Cloud, Summer 2026 ----------
  {
    slug: "cirrus-shirt",
    code: "BRK 26-01",
    name: "Cirrus Linen Shirt",
    category: "tops",
    collection: "cloud",
    colours: ["cloud", "sage"],
    tile: "paper",
    price: 1690,
    sale: 30,
    fact: "Washed linen, long sleeve",
    fabric: "100% linen, garment washed",
    sizes: ["S", "M", "L", "XL"],
    description: "A long-sleeve linen shirt that stays cool at noon. Wear it buttoned, or open over a tee.",
  },
  {
    slug: "haze-shorts",
    code: "BRK 26-02",
    name: "Haze Pleated Shorts",
    category: "trousers",
    collection: "cloud",
    colours: ["stone", "cloud"],
    tile: "paper",
    price: 1290,
    sale: 30,
    fact: "Single pleat, above the knee",
    fabric: "Cotton and linen twill",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Tailored shorts with one pleat and a clean waistband, made to wear with the Cirrus shirt.",
  },
  {
    slug: "drizzle-polo",
    code: "BRK 26-03",
    name: "Drizzle Knit Polo",
    category: "knit",
    collection: "cloud",
    colours: ["sage", "cloud"],
    tile: "paper",
    price: 1590,
    sale: 20,
    fact: "Fine gauge cotton knit",
    fabric: "Mercerised cotton, 14 gauge",
    sizes: ["S", "M", "L", "XL"],
    description: "A knitted polo light enough for July and smart enough for the office.",
  },
  {
    slug: "nimbus-trousers",
    code: "BRK 26-04",
    name: "Nimbus Wide Trousers",
    category: "trousers",
    collection: "cloud",
    colours: ["stone", "cloud"],
    tile: "paper",
    price: 1890,
    sale: 30,
    fact: "Wide leg, drawcord waist",
    fabric: "100% linen, 210 gsm",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Wide linen trousers with a drawcord inside the waistband. They move with the wind.",
  },
  {
    slug: "fog-hat",
    code: "BRK 26-05",
    name: "Fog Bucket Hat",
    category: "goods",
    collection: "cloud",
    colours: ["cloud", "stone"],
    tile: "paper",
    price: 590,
    sale: 20,
    fact: "Soft brim, washed cotton",
    fabric: "Washed cotton canvas",
    sizes: ["One size"],
    description: "A soft bucket hat that folds into a pocket.",
  },
  // ---------- Cocoa, Winter 2025 ----------
  {
    slug: "ember-overcoat",
    code: "BRK 25-01",
    name: "Ember Overcoat",
    category: "jackets",
    collection: "cocoa",
    colours: ["cocoa", "charcoal"],
    tile: "sand",
    price: 6500,
    sale: 30,
    fact: "Wool, knee length",
    fabric: "Wool and cashmere blend, fully lined",
    sizes: ["S", "M", "L", "XL"],
    description: "A knee-length overcoat in heavy wool, cut with room for a knit underneath.",
  },
  {
    slug: "hearth-cords",
    code: "BRK 25-02",
    name: "Hearth Cord Trousers",
    category: "trousers",
    collection: "cocoa",
    colours: ["cocoa", "oat"],
    tile: "sand",
    price: 2190,
    sale: 30,
    fact: "Wide wale corduroy",
    fabric: "Cotton corduroy, 8 wale",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Straight-leg corduroy with a wide wale that softens with every wear.",
  },
  {
    slug: "kindle-cable",
    code: "BRK 25-03",
    name: "Kindle Cable Knit",
    category: "knit",
    collection: "cocoa",
    colours: ["oat", "cocoa"],
    tile: "paper",
    price: 2290,
    sale: 20,
    fact: "Chunky cable, lambswool",
    fabric: "Lambswool, 3 gauge",
    sizes: ["S", "M", "L", "XL"],
    description: "A chunky cable crew neck. Heavy, warm, and better every winter.",
  },
  {
    slug: "ash-flannel",
    code: "BRK 25-04",
    name: "Ash Flannel Overshirt",
    category: "tops",
    collection: "cocoa",
    colours: ["charcoal", "cocoa"],
    tile: "sand",
    price: 1490,
    sale: 30,
    fact: "Brushed cotton flannel",
    fabric: "Brushed cotton flannel, 220 gsm",
    sizes: ["S", "M", "L", "XL"],
    description: "A brushed flannel overshirt in one solid colour. Wear it as a shirt or as a light jacket.",
  },
  {
    slug: "cinder-beanie",
    code: "BRK 25-05",
    name: "Cinder Beanie",
    category: "goods",
    collection: "cocoa",
    colours: ["cocoa", "oat", "charcoal"],
    tile: "sand",
    price: 490,
    sale: 20,
    fact: "Rib knit, folded cuff",
    fabric: "Merino wool rib",
    sizes: ["One size"],
    description: "A ribbed merino beanie with a deep cuff.",
  },
];

/** Old links: the Deep Tee is now the Splash Tee in Deep Water. */
export const MOVED: Record<string, { slug: string; colour: ColorId }> = { "deep-tee": { slug: "splash-tee", colour: "deep" } };

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

/** A colour the piece really comes in, or its first. */
export const colourOf = (p: Pick<Product, "colours">, c?: string): ColorId =>
  p.colours.includes(c as ColorId) ? (c as ColorId) : p.colours[0];

const key = (p: Pick<Product, "slug" | "colours">, c?: string) => {
  const k = colourOf(p, c);
  return k === p.colours[0] ? p.slug : `${p.slug}--${k}`;
};

/** The flat lay of the piece in a colour (the first colour when none is given). */
export const imageOf = (p: Pick<Product, "slug" | "colours">, c?: string) => `/products/${key(p, c)}.webp`;

/** What the piece costs today: the sale price when it is on sale, rounded down to ten baht. */
export const priceOf = (p: Pick<Product, "price" | "sale">) => (p.sale ? Math.floor((p.price * (100 - p.sale)) / 1000) * 10 : p.price);

export const SALE = { until: "31 Dec 2026", upTo: 30 } as const;

export const baht = (n: number) => `฿${n.toLocaleString("en-US")}`;

/** The backdrop colour sampled from each product photo (assets/gen/export.py), so tile and photo meet without a seam. */
export const fieldOf = (p: Pick<Product, "slug" | "tile" | "colours">, c?: string): string =>
  (fields as Record<string, string>)[key(p, c)] ?? (fields as Record<string, string>)[p.slug] ?? colors[p.tile].hex;
