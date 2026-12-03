import { colors, type ColorId } from "@/config/colors";
import fields from "./fields.json";

export type Category = "jackets" | "trousers" | "tops" | "knit" | "swim" | "goods";

export const categories: { id: Category; label: string }[] = [
  { id: "jackets", label: "Jackets & coats" },
  { id: "trousers", label: "Trousers" },
  { id: "tops", label: "Tees & shirts" },
  { id: "knit", label: "Knitwear" },
  { id: "swim", label: "Swim" },
  { id: "goods", label: "Accessories" },
];

export type Product = {
  slug: string;
  /** Swatch-style number printed under every tile, like a colour chip. */
  code: string;
  name: string;
  category: Category;
  color: ColorId;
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
    color: "aqua",
    tile: "paper",
    price: 6900,
    fact: "Wool melton, single breasted",
    fabric: "Recycled wool melton, fully lined",
    sizes: ["S", "M", "L", "XL"],
    description: "The long coat of the season. Clean single-breasted front, dropped shoulder, cut to sit over a knit.",
  },
  {
    slug: "current-jacket",
    code: "BRK 27-02",
    name: "Current Chore Jacket",
    category: "jackets",
    color: "aqua",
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
    color: "deep",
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
    color: "aqua",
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
    color: "aqua",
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
    color: "deep",
    tile: "foam",
    price: 2690,
    sale: 20,
    fact: "Double pleat, wide leg",
    fabric: "Cotton gabardine",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Two deep pleats and a wide leg in Deep Water. The darkest piece of the season.",
  },
  {
    slug: "pier-cargo",
    code: "BRK 27-07",
    name: "Pier Cargo Pants",
    category: "trousers",
    color: "deep",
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
    color: "sand",
    tile: "aqua",
    price: 1490,
    sale: 20,
    fact: "Wide leg, cotton twill",
    fabric: "Cotton twill, 280 gsm",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Wide, pleated, the colour of wet sand. The one neutral in a one-colour season.",
  },
  {
    slug: "splash-tee",
    code: "BRK 27-09",
    name: "Splash Tee",
    category: "tops",
    color: "aqua",
    tile: "foam",
    price: 690,
    fact: "240 gsm cotton, boxy",
    fabric: "100% cotton jersey, 240 gsm, garment dyed",
    sizes: ["S", "M", "L", "XL"],
    description: "The season in one shirt. Heavy jersey, dropped shoulder, dyed after sewing so the colour sits deep in the seams.",
  },
  {
    slug: "deep-tee",
    code: "BRK 27-10",
    name: "Deep Tee",
    category: "tops",
    color: "deep",
    tile: "aqua",
    price: 690,
    sale: 30,
    fact: "Same tee, deep water",
    fabric: "100% cotton jersey, 240 gsm, garment dyed",
    sizes: ["S", "M", "L", "XL"],
    description: "The Splash Tee in the colour of the water three metres down. Pairs with everything else here.",
  },
  {
    slug: "shoreline-overshirt",
    code: "BRK 27-11",
    name: "Shoreline Overshirt",
    category: "tops",
    color: "aqua",
    tile: "paper",
    price: 1590,
    fact: "Washed linen, two pockets",
    fabric: "100% linen, stone washed",
    sizes: ["S", "M", "L", "XL"],
    description: "A shirt you wear open over everything. Washed linen that creases the right way and dries in an hour.",
  },
  {
    slug: "ripple-knit",
    code: "BRK 27-12",
    name: "Ripple Knit",
    category: "knit",
    color: "aqua",
    tile: "foam",
    price: 1790,
    fact: "Rib knit, cotton blend",
    fabric: "Cotton and recycled nylon, 5 gauge rib",
    sizes: ["S", "M", "L", "XL"],
    description: "Ribs that run like the lines a wave leaves on sand. Heavy enough for air-conditioned offices.",
  },
  {
    slug: "wave-shorts",
    code: "BRK 27-13",
    name: "Wave Shorts",
    category: "swim",
    color: "aqua",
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
    code: "BRK 27-14",
    name: "Pool Cap",
    category: "goods",
    color: "aqua",
    tile: "paper",
    price: 590,
    fact: "Six panel, washed cotton",
    fabric: "Washed cotton twill, adjustable strap",
    sizes: ["One size"],
    description: "Soft crown, short brim, fades nicely in the sun.",
  },
  {
    slug: "low-tide-tote",
    code: "BRK 27-15",
    name: "Low Tide Tote",
    category: "goods",
    color: "sand",
    tile: "foam",
    price: 490,
    sale: 20,
    fact: "Canvas, fits a towel",
    fabric: "12 oz cotton canvas",
    sizes: ["One size"],
    description: "Big enough for a towel, a book and the hoodie. Aqua handles so you find it in the pile.",
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const imageOf = (p: Pick<Product, "slug">) => `/products/${p.slug}.webp`;

/** What the piece costs today: the sale price when it is on sale, rounded down to ten baht. */
export const priceOf = (p: Pick<Product, "price" | "sale">) => (p.sale ? Math.floor((p.price * (100 - p.sale)) / 1000) * 10 : p.price);

export const SALE = { until: "31 Dec 2026", upTo: 30 } as const;

export const baht = (n: number) => `฿${n.toLocaleString("en-US")}`;

/** The backdrop colour sampled from each product photo (assets/gen/export.py), so tile and photo meet without a seam. */
export const fieldOf = (p: Pick<Product, "slug" | "tile">): string =>
  (fields as Record<string, string>)[p.slug] ?? colors[p.tile].hex;
