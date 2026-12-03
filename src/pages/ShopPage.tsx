import { Link, useSearch } from "@tanstack/react-router";
import { ProductTile } from "@/components/ProductTile";
import { SALE, categories, products } from "@/features/catalog/products";

// Three double tiles fill the four-column grid exactly (15 + 3 × 3 = 24 cells).
const FEATURED = new Set(["harbour-coat", "ebb-trousers", "ripple-knit"]);

export function ShopPage() {
  const { c } = useSearch({ from: "/shop" });
  const list = c === "sale" ? products.filter((p) => p.sale) : c ? products.filter((p) => p.category === c) : products;
  const active = c === "sale" ? { label: `Winter sale, up to ${SALE.upTo}% off` } : categories.find((x) => x.id === c);
  return (
    <section className="page shop" aria-labelledby="shop-title">
      <div className="shop__head">
        <h1 id="shop-title" data-rise="">{c === "sale" ? active!.label : active ? `${active.label}, Season 27` : `Season 27, all ${products.length} pieces`}</h1>
        <p className="shop__sub" data-rise="">
          {list.length} {list.length === 1 ? "piece" : "pieces"} · {c === "sale" ? `until ${SALE.until}` : "Season 27, Aqua Splash"}
        </p>
      </div>
      <nav className="filters" aria-label="Filter by category">
        <Link to="/shop" search={{}} className="filter" activeOptions={{ includeSearch: true }} aria-current={!c ? "page" : undefined}>
          All
        </Link>
        {categories.map((x) => (
          <Link key={x.id} to="/shop" search={{ c: x.id }} className="filter" aria-current={c === x.id ? "page" : undefined}>
            {x.label}
          </Link>
        ))}
        <Link to="/shop" search={{ c: "sale" }} className="filter filter--sale" aria-current={c === "sale" ? "page" : undefined}>
          Sale
        </Link>
      </nav>
      <div className="catalogue">
        {list.map((p, i) => (
          <ProductTile key={p.slug} p={p} big={!c && FEATURED.has(p.slug)} eager={i < 4} index={i} />
        ))}
      </div>
    </section>
  );
}
