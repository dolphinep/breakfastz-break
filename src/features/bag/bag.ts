import { useSyncExternalStore } from "react";
import { priceOf, productBySlug, type Product } from "@/features/catalog/products";

export type Line = { slug: string; size: string; qty: number };

const KEY = "break.bag.v1";
const listeners = new Set<() => void>();
let lines: Line[] = read();
let open = false;

function read(): Line[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Line[]).filter((l) => productBySlug(l.slug)) : [];
  } catch {
    return [];
  }
}

function emit() {
  localStorage.setItem(KEY, JSON.stringify(lines));
  for (const fn of listeners) fn();
}

export const bag = {
  add(slug: string, size: string) {
    const hit = lines.find((l) => l.slug === slug && l.size === size);
    lines = hit
      ? lines.map((l) => (l === hit ? { ...l, qty: Math.min(9, l.qty + 1) } : l))
      : [...lines, { slug, size, qty: 1 }];
    open = true;
    emit();
  },
  setQty(slug: string, size: string, qty: number) {
    lines = qty <= 0
      ? lines.filter((l) => !(l.slug === slug && l.size === size))
      : lines.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.min(9, qty) } : l));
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
