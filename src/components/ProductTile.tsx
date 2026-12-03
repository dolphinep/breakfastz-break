import { Link } from "@tanstack/react-router";
import { colors } from "@/config/colors";
import { Price } from "@/components/Price";
import { fieldOf, imageOf, type Product } from "@/features/catalog/products";

/** A product shown like a colour chip: the item on its field, the name and number on the strip below, a dot per colour. */
export function ProductTile({ p, big = false, eager = false, index = 0 }: { p: Product; big?: boolean; eager?: boolean; index?: number }) {
  const first = colors[p.colours[0]];
  return (
    <Link data-rise="" to="/shop/$slug" params={{ slug: p.slug }} className={`tile ${big ? "tile--big" : ""}`} style={{ animationDelay: `${index * 70}ms` }}>
      <span className="tile__field" style={{ background: fieldOf(p) }}>
        <img src={imageOf(p)} alt={`${p.name}, ${first.name}`} width={896} height={1120} loading={eager ? "eager" : "lazy"} />
        {p.sale ? <span className="tag-sale">−{p.sale}%</span> : null}
      </span>
      <span className="tile__strip">
        <span className="tile__name">{p.name}</span>
        <span className="tile__meta">
          {p.code} · <Price p={p} />
        </span>
        {p.colours.length > 1 && (
          <span className="tile__colours">
            {p.colours.map((id) => (
              <span key={id} className="tile__dot" style={{ background: colors[id].hex }} aria-hidden="true" />
            ))}
            <span className="tile__count">{p.colours.length} colours</span>
          </span>
        )}
      </span>
    </Link>
  );
}
