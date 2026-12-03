import { DEFAULT_FIT, lookWith } from "@/features/fit/outfit";
import { Price } from "@/components/Price";
import { Link, Navigate, useNavigate, useParams, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { ProductTile } from "@/components/ProductTile";
import { colors } from "@/config/colors";
import { bag } from "@/features/bag/bag";
import { BreakClock } from "@/features/break-time/BreakClock";
import { MOVED, categories, collectionOf, colourOf, fieldOf, imageOf, productBySlug, products } from "@/features/catalog/products";
import { NotFound } from "./NotFound";

export function ProductPage() {
  const { slug } = useParams({ from: "/shop/$slug" });
  const search = useSearch({ from: "/shop/$slug" });
  const navigate = useNavigate({ from: "/shop/$slug" });
  const p = productBySlug(slug);
  const [size, setSize] = useState<string | null>(null);
  const [warn, setWarn] = useState(false);
  const moved = MOVED[slug];
  if (moved) return <Navigate to="/shop/$slug" params={{ slug: moved.slug }} search={{ colour: moved.colour }} replace />;
  if (!p) return <NotFound />;
  const colour = colourOf(p, search.colour);
  const c = colors[colour];
  const col = collectionOf(p.collection);
  const only = p.sizes.length === 1 ? p.sizes[0] : null;
  const chosen = only ?? size;
  const same = products.filter((x) => x.slug !== p.slug && x.collection === p.collection);
  const more = [...same, ...products.filter((x) => x.collection !== p.collection)].slice(0, 4);
  const cat = categories.find((x) => x.id === p.category)!;
  const look = lookWith(p.slug, colour);

  function add() {
    if (!chosen || !p) return setWarn(true);
    bag.add(p.slug, colour, chosen);
  }

  return (
    <>
      <section className="pdp" aria-labelledby="pdp-title">
        <div className="pdp__media" style={{ background: fieldOf(p, colour) }}>
          <img key={colour} src={imageOf(p, colour)} alt={`${p.name}, ${c.name}`} width={896} height={1120} />
        </div>
        <div className="pdp__info">
          <p className="pdp__collection">
            <Link to="/shop" search={{ col: col.id }}>{col.name}</Link> · {col.when}
            {!col.current && <span className="pdp__archive">Earlier collection</span>}
          </p>
          <h1 id="pdp-title">{p.name} <span className="pdp__h1-colour">in {c.name}</span></h1>
          <p className="pdp__fact">{p.fact} · {p.code}</p>
          <p className="pdp__price">
            <Price p={p} />
            {p.sale ? <span className="tag-sale tag-sale--inline">{col.current ? "Winter sale" : "Last pieces"} −{p.sale}%</span> : null}
          </p>
          {p.colours.length > 1 && (
            <fieldset className="swatches">
              <legend>
                Colour <span className="swatches__name">{c.name}</span>
              </legend>
              <div className="swatches__row">
                {p.colours.map((id) => (
                  <label key={id} className="swatch" title={colors[id].name}>
                    <input
                      type="radio"
                      name="colour"
                      value={id}
                      checked={colour === id}
                      onChange={() => navigate({ search: { colour: id === p.colours[0] ? undefined : id }, replace: true, resetScroll: false })}
                    />
                    <span className="swatch__chip" style={{ background: fieldOf(p, id) }}>
                      <img src={imageOf(p, id)} alt="" width={72} height={90} />
                    </span>
                    <span className="swatch__dot" style={{ background: colors[id].hex }} aria-hidden="true" />
                    <span className="sr-only">{colors[id].name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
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
            Add to bag, {c.name}{chosen && !only ? `, size ${chosen}` : ""}
          </button>
          {look && (
            <Link to="/fit" search={{ ...DEFAULT_FIT, look: look.id }} className="pdp__fit">See it worn in the fitting room</Link>
          )}
          <BreakClock compact />
          <p className="pdp__desc" data-rise="">{p.description}</p>
          <dl className="pdp__facts" data-rise="">
            <dt>Fabric</dt><dd>{p.fabric}</dd>
            <dt>Colours</dt><dd>{p.colours.map((id) => colors[id].name).join(", ")}</dd>
            <dt>Sizes</dt><dd>{p.sizes.join(", ")}</dd>
            <dt>Collection</dt><dd>{col.name}, {col.when}</dd>
          </dl>
          <p className="pdp__crumb">
            <Link to="/shop">Back to shop</Link> / <Link to="/shop" search={{ c: p.category }}>{cat.label}</Link>
          </p>
        </div>
      </section>
      <section className="more" aria-labelledby="more-title">
        <h2 id="more-title" data-rise="">{same.length ? `More from ${col.name}` : "Wears well with"}</h2>
        <div className="catalogue catalogue--four">
          {more.map((x) => <ProductTile key={x.slug} p={x} />)}
        </div>
      </section>
    </>
  );
}
