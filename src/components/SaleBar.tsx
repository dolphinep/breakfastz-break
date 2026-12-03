import { Link, useRouterState } from "@tanstack/react-router";
import { SALE, products } from "@/features/catalog/products";

/** The announcement band under the header. Sample offer for the demo store. */
export function SaleBar() {
  const n = products.filter((p) => p.sale).length;
  // on the sale page itself the band would only repeat the heading
  const onSale = useRouterState({ select: (s) => s.location.pathname === "/shop" && (s.location.search as { c?: string }).c === "sale" });
  if (onSale) return null;
  return (
    <aside className="salebar" aria-label="Sale">
      <p>
        <span className="salebar__word">Winter sale</span>
        <span>Up to {SALE.upTo}% off<span className="salebar__more"> {n} pieces, until {SALE.until}</span></span>
        <Link to="/shop" search={{ c: "sale" }} className="salebar__link">Shop the sale</Link>
      </p>
    </aside>
  );
}
