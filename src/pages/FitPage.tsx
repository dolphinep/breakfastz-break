import { useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Price } from "@/components/Price";
import { colors } from "@/config/colors";
import { bag } from "@/features/bag/bag";
import { baht, fieldOf, imageOf, productBySlug } from "@/features/catalog/products";
import { DressForm } from "@/features/fit/DressForm";
import { BOTTOMS, FORMS, HEMS, LAYERS, TOPS, WEARS, colourNote, piecesOf, sizeFor, totalOf, DEFAULT_LOOK, type Look } from "@/features/fit/outfit";

/** Lookbook frames, each opening the same outfit on the form. */
const WORN: { src: string; alt: string; label: string; look: Look }[] = [
  { src: "/look/look-street-7.webp", alt: "Splash Tee and Drift Trousers on a sunny street", label: "Splash Tee, tucked, with Drift Trousers", look: { ...DEFAULT_LOOK, top: "splash-tee", wear: "in", layer: "none", bottom: "drift-trousers", hem: "roll" } },
  { src: "/look/look-pool-7.webp", alt: "Ripple Knit and Wave Shorts by a pool", label: "Ripple Knit with Wave Shorts", look: { ...DEFAULT_LOOK, top: "ripple-knit", wear: "out", layer: "none", bottom: "wave-shorts", hem: "cuff" } },
  { src: "/look/look-studio-7.webp", alt: "The Tide Zip Hoodie against an aqua wall", label: "Tide Zip Hoodie over the Deep Tee", look: { ...DEFAULT_LOOK, top: "deep-tee", wear: "out", layer: "tide-hoodie", bottom: "ebb-trousers", hem: "full" } },
  { src: "/look/look-gallery-22.webp", alt: "The Harbour Coat in an empty stone gallery", label: "Harbour Coat, a suit in one colour", look: { ...DEFAULT_LOOK, top: "splash-tee", wear: "in", layer: "harbour-coat", bottom: "ebb-trousers", hem: "full" } },
];

type Opt = { id: string; label: string; slug?: string };

/** One question, answered with a row of radio pills; pieces show their colour and price. */
function Choice({ name, legend, value, opts, onPick }: { name: string; legend: string; value: string; opts: Opt[]; onPick: (v: string) => void }) {
  return (
    <fieldset className="fit__q" data-rise="">
      <legend>{legend}</legend>
      <div className="fit__opts">
        {opts.map((o) => {
          const p = o.slug ? productBySlug(o.slug) : undefined;
          return (
            <label key={o.id} className={`opt ${p ? "opt--piece" : ""}`}>
              <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onPick(o.id)} />
              <span className="opt__body">
                {p && <span className="opt__dot" style={{ background: colors[p.color].hex }} aria-hidden="true" />}
                <span className="opt__label">{o.label}</span>
                {p && <span className="opt__price"><Price p={p} /></span>}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

const pieceOpts = (list: { slug: string }[]): Opt[] => list.map((x) => ({ id: x.slug, label: productBySlug(x.slug)!.name, slug: x.slug }));

export function FitPage() {
  const look = useSearch({ from: "/fit" });
  const navigate = useNavigate({ from: "/fit" });
  const [added, setAdded] = useState(false);
  const set = (patch: Partial<Look>) => { setAdded(false); navigate({ search: { ...look, ...patch }, replace: true, resetScroll: false }); };
  const pieces = piecesOf(look);
  const note = colourNote(look);
  const top = productBySlug(look.top)!;
  const describe = `${top.name} ${WEARS.find((w) => w.id === look.wear)!.label.toLowerCase()}` +
    (look.layer !== "none" ? ` under the ${productBySlug(look.layer)!.name}` : "") +
    `, ${productBySlug(look.bottom)!.name} ${HEMS.find((h) => h.id === look.hem)!.label.toLowerCase()}, on the size ${look.form} form`;

  const addAll = () => {
    for (const p of pieces) bag.add(p.slug, sizeFor(p, look.form));
    setAdded(true);
  };

  return (
    <section className="page fit" aria-labelledby="fit-title">
      <div className="fit__grid">
      <div className="fit__stage">
        <DressForm look={look} title={describe} />
        <p className="fit__caption">{describe}.</p>
      </div>
      <div className="fit__panel">
        <h1 id="fit-title">Fitting room</h1>
        <p className="fit__lead">Dress the form in Season 27. Pick a body, tuck the shirt, roll the hem, and see how the colours sit together.</p>

        <Choice name="form" legend="The form" value={look.form} opts={FORMS} onPick={(v) => set({ form: v as Look["form"] })} />
        <Choice name="top" legend="Shirt" value={look.top} opts={pieceOpts(TOPS)} onPick={(v) => set({ top: v })} />
        <Choice name="wear" legend="Wear it" value={look.wear} opts={WEARS} onPick={(v) => set({ wear: v as Look["wear"] })} />
        <Choice name="layer" legend="Second layer" value={look.layer} opts={[{ id: "none", label: "None" }, ...pieceOpts(LAYERS)]} onPick={(v) => set({ layer: v })} />
        <Choice name="bottom" legend="Trousers" value={look.bottom} opts={pieceOpts(BOTTOMS)} onPick={(v) => set({ bottom: v })} />
        <Choice name="hem" legend="Hem" value={look.hem} opts={HEMS} onPick={(v) => set({ hem: v as Look["hem"] })} />
        <label className="fit__cap">
          <input type="checkbox" checked={look.cap} onChange={(e) => set({ cap: e.target.checked })} />
          Add the Pool Cap
        </label>

        <div className="fit__tones" data-rise="">
          <ul className="fit__chips" aria-label="Colours in this look">
            {note.tones.map((t) => (
              <li key={t}><span style={{ background: colors[t].hex }} aria-hidden="true" />{colors[t].name}</li>
            ))}
          </ul>
          <p>{note.line}</p>
        </div>

        <div className="fit__buy" data-rise="">
          <ul className="fit__list">
            {pieces.map((p) => (
              <li key={p.slug}>
                <img src={imageOf(p)} alt="" width={56} height={70} loading="lazy" style={{ background: fieldOf(p) }} />
                <Link to="/shop/$slug" params={{ slug: p.slug }}>{p.name}</Link>
                <span>Size {sizeFor(p, look.form)} · <Price p={p} /></span>
              </li>
            ))}
          </ul>
          <p className="fit__total">The look: {baht(totalOf(look))}</p>
          <button type="button" className="btn btn--wide" onClick={addAll}>Add the look to bag, {pieces.length} pieces</button>
          <p className="fit__done" role="status">{added ? "Added to your bag." : ""}</p>
        </div>
      </div>
      </div>
      <section className="fit__worn" aria-labelledby="worn-title">
        <h2 id="worn-title" data-rise="">Worn in the lookbook</h2>
        <ul>
          {WORN.map((w) => (
            <li key={w.src} data-rise="">
              <Link to="/fit" search={w.look}>
                <img src={w.src} alt={w.alt} width={600} height={750} loading="lazy" />
                <span>{w.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
