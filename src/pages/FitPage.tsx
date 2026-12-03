import { useMemo, useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Price } from "@/components/Price";
import { colors } from "@/config/colors";
import { bag } from "@/features/bag/bag";
import { baht, fieldOf, imageOf } from "@/features/catalog/products";
import { FitPhoto } from "@/features/fit/FitPhoto";
import { FORMS, LOOKS, WEARS, colourNote, hemsFor, lookOf, photoOf, piecesOf, sizeFor, totalOf, type Fit } from "@/features/fit/outfit";

type Opt = { id: string; label: string };

/** One question, answered with a row of radio pills. */
function Choice({ name, legend, value, opts, onPick }: { name: string; legend: string; value: string; opts: Opt[]; onPick: (v: string) => void }) {
  return (
    <fieldset className="fit__q" data-rise="">
      <legend>{legend}</legend>
      <div className="fit__opts">
        {opts.map((o) => (
          <label key={o.id} className="opt">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onPick(o.id)} />
            <span className="opt__body"><span className="opt__label">{o.label}</span></span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function FitPage() {
  const fit = useSearch({ from: "/fit" });
  const navigate = useNavigate({ from: "/fit" });
  const [added, setAdded] = useState(false);
  const set = (patch: Partial<Fit>) => { setAdded(false); navigate({ search: { ...fit, ...patch }, replace: true, resetScroll: false }); };
  const look = lookOf(fit.look);
  const pieces = piecesOf(fit);
  const note = colourNote(fit);
  const hems = hemsFor(fit.look);
  const describe = `${look.name}: ${pieces.map((p) => p.name).join(", ")}, ${WEARS.find((w) => w.id === fit.wear)!.label.toLowerCase()}, ${hems.find((h) => h.id === fit.hem)!.label.toLowerCase()}, on the size ${fit.form} model`;
  // the photos one click away: other wears and hems of this look, and this look on the other sizes
  const preload = useMemo(() => [
    ...WEARS.flatMap((w) => hemsFor(fit.look).map((h) => photoOf({ ...fit, wear: w.id, hem: h.id }))),
    ...FORMS.map((f) => photoOf({ ...fit, form: f.id })),
  ], [fit]);

  const addAll = () => {
    for (const p of pieces) bag.add(p.slug, p.colour, sizeFor(p, fit.form));
    setAdded(true);
  };

  return (
    <section className="page fit" aria-labelledby="fit-title">
      <div className="fit__grid">
        <div className="fit__stage">
          <FitPhoto src={photoOf(fit)} alt={describe} preload={preload} />
        </div>
        <div className="fit__panel">
          <h1 id="fit-title">Fitting room</h1>
          <p className="fit__lead">Six looks from Aqua Splash on four bodies. Pick a size, tuck the shirt, roll the hem.</p>

          <fieldset className="fit__q" data-rise="">
            <legend>The look</legend>
            <div className="fit__looks">
              {LOOKS.map((l) => (
                <label key={l.id} className="look-pick">
                  <input type="radio" name="look" value={l.id} checked={fit.look === l.id} onChange={() => set({ look: l.id })} />
                  <span className="look-pick__body">
                    <img src={photoOf({ form: fit.form, look: l.id, wear: "out", hem: "full" })} alt="" width={832} height={1248} />
                    <span className="look-pick__name">{l.name}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <Choice name="form" legend="Body size" value={fit.form} opts={FORMS} onPick={(v) => set({ form: v as Fit["form"] })} />
          <Choice name="wear" legend="Wear the top" value={fit.wear} opts={WEARS} onPick={(v) => set({ wear: v as Fit["wear"] })} />
          {hems.length > 1 && <Choice name="hem" legend="Hem" value={fit.hem} opts={hems} onPick={(v) => set({ hem: v as Fit["hem"] })} />}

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
                  <img src={imageOf(p, p.colour)} alt="" width={56} height={70} loading="lazy" style={{ background: fieldOf(p, p.colour) }} />
                  <Link to="/shop/$slug" params={{ slug: p.slug }} search={{ colour: p.colour }}>{p.name}</Link>
                  <span>Size {sizeFor(p, fit.form)} · <Price p={p} /></span>
                </li>
              ))}
            </ul>
            <p className="fit__total">The look: {baht(totalOf(fit))}</p>
            <button type="button" className="btn btn--wide" onClick={addAll}>Add the look to bag, {pieces.length} pieces</button>
            <p className="fit__done" role="status">{added ? "Added to your bag." : ""}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
