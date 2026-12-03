import { Link } from "@tanstack/react-router";
import { DEFAULT_FIT } from "@/features/fit/outfit";
import { Reveal } from "@/components/Reveal";
import { colors, type ColorId } from "@/config/colors";
import { bag } from "@/features/bag/bag";
import { BreakClock } from "@/features/break-time/BreakClock";
import { CURRENT, baht, collections, fieldOf, imageOf, productBySlug, products } from "@/features/catalog/products";
import { contrast } from "@/lib/contrast";
import { useChipAside } from "@/features/hero/useChipAside";

const aquaCount = products.filter((p) => p.collection === "aqua").length;

function Hero() {
  const { chip, copy, aside } = useChipAside();
  const aqua = colors.aqua;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero__media">
        <img src="/look/campaign.webp" alt="A model in the Harbour Coat in Aqua Splash, alone in a pale stone gallery" width={1536} height={864} fetchPriority="high" />
      </picture>
      <div className="hero__track">
        <div ref={chip} className="hero__chip">
          <span className="hero__chip-field" style={{ background: aqua.hex }} />
          <span className="hero__chip-strip">
            <span className="hero__chip-brand">PANTONE<sup>®</sup></span>
            <span>{aqua.code} TCX</span>
            <span className="hero__chip-name">{aqua.name}</span>
          </span>
        </div>
      </div>
      <div ref={copy} className={`hero__copy ${aside ? "is-aside" : ""}`}>
        <p className="hero__kicker">New collection · {CURRENT.when}</p>
        <h1 id="hero-title">Aqua Splash</h1>
        <p className="hero__line">{aquaCount} pieces in the colour of 2027. Clothes for the pause between waves.</p>
        <div className="hero__actions">
          <Link to="/shop" search={{ col: "aqua" }} className="btn btn--paper">Shop Aqua Splash</Link>
          <Link to="/fit" search={DEFAULT_FIT} className="btn btn--ghost">Fitting room</Link>
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const pair = [
    { p: productBySlug("harbour-coat")!, size: "M" },
    { p: productBySlug("ebb-trousers")!, size: "32" },
  ];
  return (
    <section className="showcase" aria-labelledby="showcase-title">
      {pair.map(({ p, size }, i) => (
        <div key={p.slug} className="showcase__panel" style={{ background: fieldOf(p) }}>
          {i === 0 && <h2 id="showcase-title" className="showcase__title">A suit in one colour</h2>}
          <img className="showcase__img" src={imageOf(p)} alt={p.name} width={896} height={1120} loading="lazy" />
          <div className="showcase__row">
            <p>
              <span className="showcase__name">{p.name}</span>
              <span className="showcase__fact">{p.fact} · {baht(p.price)}</span>
            </p>
            <div className="showcase__actions">
              <button type="button" className="btn" onClick={() => bag.add(p.slug, p.colours[0], size)}>Add size {size}</button>
              <Link to="/shop/$slug" params={{ slug: p.slug }} className="btn btn--paper">Details</Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function Thumb({ slug }: { slug: string }) {
  const p = productBySlug(slug)!;
  return (
    <span className="thumb">
      <img src={imageOf(p)} alt="" width={64} height={80} loading="lazy" />
    </span>
  );
}

function Intro() {
  return (
    <section className="intro" aria-labelledby="intro-title">
      <h2 id="intro-title" className="sr-only">What BREAK makes</h2>
      <Reveal>
        <p className="intro__statement">
          Our newest collection: coats <Thumb slug="harbour-coat" />, trousers <Thumb slug="ebb-trousers" /> and
          knits <Thumb slug="ripple-knit" /> in the colour of 2027.
        </p>
        <p className="intro__after">
          Before it came Cloud <Thumb slug="cirrus-shirt" /> and Cocoa <Thumb slug="ember-overcoat" />. Both are still in the
          shop. <a href="#earlier">See the earlier collections</a>
        </p>
      </Reveal>
    </section>
  );
}

const LOOKS = [
  { src: "/look/look-reflect-22.webp", alt: "Chore jacket and trousers in Aqua Splash beside a reflecting pool" },
  { src: "/look/look-gallery-22.webp", alt: "The Harbour Coat in an empty stone gallery" },
  { src: "/look/look-studio-7.webp", alt: "Model in the Tide Zip Hoodie against an aqua backdrop" },
  { src: "/look/look-pool-7.webp", alt: "Model at the edge of a pool in the Ripple Knit and Wave Shorts" },
  { src: "/look/look-street-7.webp", alt: "Model walking a sunny street in the Splash Tee and Drift Trousers" },
  { src: "/look/look-hero-7.webp", alt: "Model in the Shoreline Overshirt against a pale aqua wall" },
  { src: "/look/look-studio-8.webp", alt: "Tonal aqua portrait in the Tide Zip Hoodie" },
  { src: "/look/look-pool-8.webp", alt: "Poolside look in aqua knit" },
  { src: "/look/look-street-8.webp", alt: "Street look with the Low Tide Tote" },
  { src: "/look/look-hero-8.webp", alt: "Overshirt and sand trousers in hard afternoon light" },
];

function Lookbook() {
  return (
    <section className="look" id="lookbook" aria-labelledby="look-title">
      <h2 id="look-title" className="look__title" data-rise="">Lookbook, {LOOKS.length} frames</h2>
      <ul className="look__row" tabIndex={0} aria-label="Lookbook frames, scroll sideways">
        {LOOKS.map((l) => (
          <li key={l.src} className="look__frame" data-rise="">
            <img src={l.src} alt={l.alt} width={600} height={900} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
}

// Sample release calendar of the collection for the demo store.
const DROPS = [
  { name: "Harbour", items: "Harbour Coat, Ebb Tailored Trousers, Splash Tee", date: "1 Dec 2026", when: "Out now" },
  { name: "Current", items: "Current Chore Jacket, Tide Pleated Trousers, Ripple Knit", date: "12 Dec 2026", when: "Next" },
  { name: "Bay", items: "Bay Blouson, Pier Cargo Pants, Deep Tee", date: "9 Jan 2027", when: "" },
  { name: "Shoreline", items: "Shoreline Overshirt, Drift Trousers, Tide Zip Hoodie", date: "6 Feb 2027", when: "" },
  { name: "Low tide", items: "Wave Shorts, Pool Cap, Low Tide Tote", date: "6 Mar 2027", when: "" },
];

function Drops() {
  return (
    <section className="drops" id="drops" aria-labelledby="drops-title">
      <div className="drops__head">
        <h2 id="drops-title">
          <span>Aqua</span>
          <span className="drops__gap" aria-hidden="true" />
          <span>Splash</span>
        </h2>
      </div>
      <div className="drops__track" aria-hidden="true">
        <img className="drops__object" src={imageOf(productBySlug("pool-cap")!)} alt="" width={320} height={400} loading="lazy" />
      </div>
      <ul className="drops__list">
        {DROPS.map((d) => (
          <li data-rise="" key={d.name} className={`drop ${d.when === "Next" ? "drop--next" : ""}`}>
            <span className="drop__name">{d.name}</span>
            <span className="drop__date">{d.when ? `${d.when} · ` : ""}{d.date}</span>
            <span className="drop__items">{d.items}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const SWATCHES: { id: ColorId; use: string }[] = [
  { id: "aqua", use: "The collection. Fields, buttons, tiles." },
  { id: "deep", use: "Every word on the page." },
  { id: "sand", use: "The one neutral, for trousers and canvas." },
  { id: "foam", use: "A lighter step of the aqua." },
  { id: "paper", use: "The ground." },
];

/** The collections before Aqua Splash, still on sale until they run out. Each panel sits on a light colour of its own. */
const EARLIER_FIELD: Record<string, ColorId> = { cloud: "cloud", cocoa: "oat" };

function Earlier() {
  const old = collections.filter((c) => !c.current);
  return (
    <section className="earlier" id="earlier" aria-labelledby="earlier-title">
      <h2 id="earlier-title" data-rise="">Earlier collections, still in the shop</h2>
      <div className="earlier__grid">
        {old.map((c) => {
          const items = products.filter((p) => p.collection === c.id);
          const most = Math.max(...items.map((p) => p.sale ?? 0));
          return (
            <article key={c.id} className="shelf-card" data-rise="" style={{ background: colors[EARLIER_FIELD[c.id] ?? "paper"].hex }}>
              <header className="shelf-card__head">
                <h3>{c.name}</h3>
                <p className="shelf-card__when">{c.when}</p>
                <span className="shelf__chips" aria-hidden="true">
                  {c.colours.map((k) => <span key={k} style={{ background: colors[k].hex }} />)}
                </span>
              </header>
              <p className="shelf-card__line">{c.line}</p>
              <ul className="shelf-card__items">
                {items.slice(0, 3).map((p) => (
                  <li key={p.slug}>
                    <Link to="/shop/$slug" params={{ slug: p.slug }} style={{ background: fieldOf(p) }}>
                      <img src={imageOf(p)} alt={p.name} width={448} height={560} loading="lazy" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="shelf-card__foot">
                <span>{items.length} pieces{most ? `, up to ${most}% off` : ""}</span>
                <Link to="/shop" search={{ col: c.id }} className="btn">Shop {c.name}</Link>
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Colour() {
  return (
    <section className="colour" id="colour" aria-labelledby="colour-title">
      <h2 id="colour-title" data-rise="">The colour, by number</h2>
      <ul className="colour__grid">
        {SWATCHES.map(({ id, use }) => {
          const c = colors[id];
          const onInk = contrast(c.hex, colors.deep.hex);
          const onWhite = contrast(c.hex, "#FFFFFF");
          return (
            <li key={id} className="chip" data-rise="">
              <span className="chip__field" style={{ background: c.hex, color: id === "deep" ? colors.paper.hex : colors.deep.hex }}>
                <span className="chip__ratio">{id === "deep" ? onWhite.toFixed(1) : onInk.toFixed(1)} : 1</span>
                <span className="chip__ratio-what">{id === "deep" ? "with paper text" : "with deep text"}</span>
              </span>
              <span className="chip__strip">
                <span className="chip__name">{c.name}</span>
                <span className="chip__meta">
                  {c.code} · {id === "aqua" ? "≈ " : ""}{c.hex}
                </span>
                <span className="chip__meta">
                  {id === "deep" ? `White text ${onWhite.toFixed(1)} : 1` : `Deep text ${onInk.toFixed(1)} : 1 · white ${onWhite.toFixed(1)} : 1`}
                </span>
                <span className="chip__use">{use}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="colour__note" data-rise="">
        White text on Aqua Splash reads at {contrast(colors.aqua.hex, "#FFFFFF").toFixed(1)} : 1, far under the 4.5 : 1 that body text needs.
        So every word on this site is set in Deep Water.
      </p>
    </section>
  );
}

function BreakTime() {
  return (
    <section className="breaktime" id="break-time" aria-labelledby="break-title">
      <h2 id="break-title" data-rise="">Lunch break ships free</h2>
      <BreakClock />
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Showcase />
      <Intro />
      <Lookbook />
      <Drops />
      <Earlier />
      <Colour />
      <BreakTime />
    </>
  );
}
