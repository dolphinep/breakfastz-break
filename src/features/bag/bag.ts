import { useSyncExternalStore } from "react";
import type { ColorId } from "@/config/colors";
import { MOVED, colourOf, priceOf, productBySlug, type Product } from "@/features/catalog/products";

export type Line = { slug: string; colour: ColorId; size: string; qty: number };

const KEY = "break.bag.v1";
const listeners = new Set<() => void>();
let lines: Line[] = read();
let open = false;

function read(): Line[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    // lines saved before colours existed: give them the piece's first colour (and follow moved pieces)
    return (parsed as Partial<Line>[]).flatMap((l) => {
      const moved = l.slug ? MOVED[l.slug] : undefined;
      const p = productBySlug(moved?.slug ?? l.slug ?? "");
      if (!p || !l.size || !l.qty) return [];
      return [{ slug: p.slug, colour: colourOf(p, moved?.colour ?? l.colour), size: l.size, qty: l.qty }];
    });
  } catch {
    return [];
  }
}

function emit() {
  localStorage.setItem(KEY, JSON.stringify(lines));
  for (const fn of listeners) fn();
}

export const bag = {
  add(slug: string, colour: ColorId, size: string) {
    const same = (l: Line) => l.slug === slug && l.colour === colour && l.size === size;
    const hit = lines.find(same);
    lines = hit
      ? lines.map((l) => (l === hit ? { ...l, qty: Math.min(9, l.qty + 1) } : l))
      : [...lines, { slug, colour, size, qty: 1 }];
    open = true;
    emit();
  },
  setQty(line: Pick<Line, "slug" | "colour" | "size">, qty: number) {
    const same = (l: Line) => l.slug === line.slug && l.colour === line.colour && l.size === line.size;
    lines = qty <= 0 ? lines.filter((l) => !same(l)) : lines.map((l) => (same(l) ? { ...l, qty: Math.min(9, qty) } : l));
    emit();
  },
  clear() {
    lines = [];
    emit();
  },
  setOpen(v: boolean) {
    open = v;
    for (const fn of listeners) fn();
  },
};

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

let snap = { lines, open };
function getSnapshot() {
  if (snap.lines !== lines || snap.open !== open) snap = { lines, open };
  return snap;
}

export type RichLine = Line & { product: Product; total: number };

export function useBag() {
  const s = useSyncExternalStore(subscribe, getSnapshot);
  const rich: RichLine[] = s.lines.map((l) => {
    const product = productBySlug(l.slug)!;
    return { ...l, product, total: priceOf(product) * l.qty };
  });
  const count = rich.reduce((n, l) => n + l.qty, 0);
  const subtotal = rich.reduce((n, l) => n + l.total, 0);
  return { lines: rich, count, subtotal, open: s.open };
}
