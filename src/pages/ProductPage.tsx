import { BOTTOMS, DEFAULT_LOOK, LAYERS, TOPS, type Look } from "@/features/fit/outfit";
import { Price } from "@/components/Price";
import { Link, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { ProductTile } from "@/components/ProductTile";
import { colors } from "@/config/colors";
import { bag } from "@/features/bag/bag";
import { BreakClock } from "@/features/break-time/BreakClock";
import { baht, categories, fieldOf, imageOf, productBySlug, products } from "@/features/catalog/products";
import { NotFound } from "./NotFound";

/** The fitting-room slot this piece goes in, if it can be worn on the form. */
const fitLink = (slug: string): Partial<Look> | null =>
  TOPS.some((x) => x.slug === slug) ? { top: slug } : LAYERS.some((x) => x.slug === slug) ? { layer: slug } : BOTTOMS.some((x) => x.slug === slug) ? { bottom: slug } : slug === "pool-cap" ? { cap: true } : null;

export function ProductPage() {
  const { slug } = useParams({ from: "/shop/$slug" });
  const p = productBySlug(slug);
  const [size, setSize] = useState<string | null>(null);
  const [warn, setWarn] = useState(false);
  if (!p) return <NotFound />;
  const only = p.sizes.length === 1 ? p.sizes[0] : null;
  const chosen = only ?? size;
  const more = products.filter((x) => x.slug !== p.slug).slice(0, 4);
  const cat = categories.find((c) => c.id === p.category)!;

  function add() {
    if (!chosen || !p) return setWarn(true);
    bag.add(p.slug, chosen);
  }

  return (
    <>
      <section className="pdp" aria-labelledby="pdp-title">
        <div className="pdp__media" style={{ background: fieldOf(p) }}>
          <img src={imageOf(p)} alt={`${p.name}, ${colors[p.color].name}`} width={896} height={1120} />
        </div>
        <div className="pdp__info">
          <h1 id="pdp-title">{p.name} <span className="pdp__h1-colour">in {colors[p.color].name}</span></h1>
          <p className="pdp__fact">{p.fact} · BREAK Season 27</p>
          <p className="pdp__price">
            <Price p={p} />
            {p.sale ? <span className="tag-sale tag-sale--inline">Winter sale −{p.sale}%</span> : null}
          </p>
          <p className="pdp__swatch">
            <span className="pdp__dot" style={{ background: colors[p.color].hex }} aria-hidden="true" />
            {colors[p.color].name} · {p.code}
          </p>
          {!only && (
            <fieldset className="sizes" aria-describedby={warn ? "size-warn" : undefined}>
              <legend>Size</legend>
              <div className="sizes__row">
                {p.sizes.map((s) => (
                  <label key={s} className="size">
                    <input type="radio" name="size" value={s} checked={size === s} onChange={() => { setSize(s); setWarn(false); }} />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
              {warn && <p id="size-warn" className="sizes__warn" role="alert">Pick a size first.</p>}
            </fieldset>
          )}
          <button type="button" className="btn btn--wide" onClick={add}>
            Add to bag{chosen ? `, size ${chosen}` : ""}
          </button>
          {fitLink(p.slug) && (
            <Link to="/fit" search={{ ...DEFAULT_LOOK, ...fitLink(p.slug) }} className="pdp__fit">Try it on the form in the fitting room</Link>
          )}
          <BreakClock compact />
          <p className="pdp__desc" data-rise="">{p.description}</p>
          <dl className="pdp__facts" data-rise="">
            <dt>Fabric</dt><dd>{p.fabric}</dd>
            <dt>Colour</dt><dd>{colors[p.color].name}</dd>
            <dt>Sizes</dt><dd>{p.sizes.join(", ")}</dd>
          </dl>
          <p className="pdp__crumb">
            <Link to="/shop">Back to shop</Link> / <Link to="/shop" search={{ c: p.category }}>{cat.label}</Link>
          </p>
        </div>
      </section>
      <section className="more" aria-labelledby="more-title">
        <h2 id="more-title" data-rise="">Wears well with</h2>
        <div className="catalogue catalogue--four">
          {more.map((x) => <ProductTile key={x.slug} p={x} />)}
        </div>
      </section>
    </>
  );
}
