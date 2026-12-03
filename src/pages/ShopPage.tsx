import { Link, useSearch } from "@tanstack/react-router";
import { ProductTile } from "@/components/ProductTile";
import { colors } from "@/config/colors";
import { SALE, categories, collectionOf, collections, products, type Collection, type Product } from "@/features/catalog/products";

// Pieces that get a double tile, in order of preference.
const FEATURED = ["harbour-coat", "ebb-trousers", "ripple-knit", "ember-overcoat", "cirrus-shirt", "kindle-cable", "nimbus-trousers"];

/** Enough double tiles (each takes 4 cells) to fill the four-column grid with no hole: n + 3k is a multiple of 4. */
function Grid({ list, eager = 0 }: { list: Product[]; eager?: number }) {
  const k = [0, 1, 2, 3].find((x) => (list.length + 3 * x) % 4 === 0)!;
  const ranked = [...list].sort((a, b) => rank(a) - rank(b));
  const big = new Set(ranked.slice(0, k).map((p) => p.slug));
  return (
    <div className="catalogue">
      {list.map((p, i) => <ProductTile key={p.slug} p={p} big={big.has(p.slug)} eager={i < eager} index={i} />)}
    </div>
  );
}
const rank = (p: Product) => (FEATURED.includes(p.slug) ? FEATURED.indexOf(p.slug) : FEATURED.length);

function Group({ col, list, eager }: { col: Collection; list: Product[]; eager?: number }) {
  return (
    <section className="shelf" aria-labelledby={`shelf-${col.id}`}>
      <div className="shelf__head">
        <h2 id={`shelf-${col.id}`}>
          <Link to="/shop" search={{ col: col.id }}>{col.name}</Link>
        </h2>
        <p className="shelf__when">
          {col.when} · {list.length} {list.length === 1 ? "piece" : "pieces"}
          {col.current ? " · new" : " · last pieces, marked down"}
        </p>
        <span className="shelf__chips" aria-hidden="true">
          {col.colours.map((c) => <span key={c} style={{ background: colors[c].hex }} />)}
        </span>
      </div>
      <Grid list={list} eager={eager} />
    </section>
  );
}

export function ShopPage() {
  const { c, col } = useSearch({ from: "/shop" });
  const inCol = col ? products.filter((p) => p.collection === col) : products;
  const list = c === "sale" ? inCol.filter((p) => p.sale) : c ? inCol.filter((p) => p.category === c) : inCol;
  const cat = categories.find((x) => x.id === c);
  const one = col ? collectionOf(col) : null;
  const title = c === "sale" ? `Sale, up to ${SALE.upTo}% off` : one ? `${one.name}${cat ? `, ${cat.label.toLowerCase()}` : ""}` : cat ? cat.label : "Every collection";
  const sub = one ? `${one.when} · ${one.line}` : c === "sale" ? `Winter sale until ${SALE.until}, and the last pieces of earlier collections.` : "Aqua Splash is new. Cloud and Cocoa are the last pieces of earlier collections, marked down.";
  // with no collection chosen, each collection gets its own shelf
  const shelves = one ? null : collections.map((x) => ({ col: x, list: list.filter((p) => p.collection === x.id) })).filter((s) => s.list.length);

  return (
    <section className="page shop" aria-labelledby="shop-title">
      <div className="shop__head">
        <h1 id="shop-title" data-rise="">{title}</h1>
        <p className="shop__sub" data-rise="">{sub}</p>
      </div>
      <nav className="filters filters--col" aria-label="Collection">
        <Link to="/shop" search={{ c }} className="filter" aria-current={!col ? "page" : undefined}>All collections</Link>
        {collections.map((x) => (
          <Link key={x.id} to="/shop" search={{ c, col: x.id }} className="filter" aria-current={col === x.id ? "page" : undefined}>
            <span className="filter__chip" style={{ background: colors[x.colours[0]].hex }} aria-hidden="true" />
            {x.name}
            {x.current && <span className="filter__new">New</span>}
          </Link>
        ))}
      </nav>
      <nav className="filters" aria-label="Filter by category">
        <Link to="/shop" search={{ col }} className="filter" aria-current={!c ? "page" : undefined}>All pieces</Link>
        {categories.map((x) => (
          <Link key={x.id} to="/shop" search={{ c: x.id, col }} className="filter" aria-current={c === x.id ? "page" : undefined}>
            {x.label}
          </Link>
        ))}
        <Link to="/shop" search={{ c: "sale", col }} className="filter filter--sale" aria-current={c === "sale" ? "page" : undefined}>
          Sale
        </Link>
      </nav>
      {list.length === 0 && <p className="shop__none">Nothing in this collection under that filter. <Link to="/shop" search={{ col }}>See all of it</Link>.</p>}
      {shelves ? shelves.map((s, i) => <Group key={s.col.id} col={s.col} list={s.list} eager={i === 0 ? 4 : 0} />) : <Grid list={list} eager={4} />}
    </section>
  );
}
