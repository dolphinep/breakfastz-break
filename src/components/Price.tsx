import { baht, priceOf, type Product } from "@/features/catalog/products";

/** Today's price; on sale, the old price struck through after it. */
export function Price({ p }: { p: Pick<Product, "price" | "sale"> }) {
  if (!p.sale) return <>{baht(p.price)}</>;
  return (
    <>
      <span className="price__now">{baht(priceOf(p))}</span>{" "}
      <s className="price__was">
        <span className="sr-only">was </span>
        {baht(p.price)}
      </s>
    </>
  );
}
