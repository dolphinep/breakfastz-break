import { Link } from "@tanstack/react-router";
import { colors } from "@/config/colors";
import { site } from "@/config/site";

const blocks: { letter: string; fill: string; ink: string; h: number }[] = [
  { letter: "B", fill: colors.aqua.hex, ink: colors.deep.hex, h: 100 },
  { letter: "R", fill: colors.sand.hex, ink: colors.deep.hex, h: 78 },
  { letter: "E", fill: colors.foam.hex, ink: colors.deep.hex, h: 90 },
  { letter: "A", fill: colors.aqua.hex, ink: colors.deep.hex, h: 66 },
  { letter: "K", fill: colors.paper.hex, ink: colors.deep.hex, h: 84 },
];

export function Footer() {
  return (
    <footer className="footer">
      <h2 className="footer__mark" aria-label="BREAK">
        {blocks.map((b) => (
          <span key={b.letter} className="footer__block" style={{ background: b.fill, color: b.ink, height: `${b.h}%` }}>
            {b.letter}
          </span>
        ))}
      </h2>
      <div className="footer__cols" data-rise="">
        <nav aria-label="Shop">
          <Link to="/shop">All pieces</Link>
          <Link to="/shop" search={{ col: "aqua" }}>Aqua Splash</Link>
          <Link to="/" hash="earlier">Earlier collections</Link>
          <Link to="/shop" search={{ c: "tops" }}>Tees &amp; shirts</Link>
          <Link to="/shop" search={{ c: "jackets" }}>Jackets &amp; coats</Link>
          <Link to="/shop" search={{ c: "trousers" }}>Trousers</Link>
          <Link to="/shop" search={{ c: "goods" }}>Accessories</Link>
        </nav>
        <nav aria-label="Aqua Splash">
          <Link to="/" hash="lookbook">Lookbook</Link>
          <Link to="/" hash="drops">Drops</Link>
          <Link to="/" hash="colour">The colour</Link>
          <Link to="/" hash="break-time">Break time</Link>
        </nav>
        <div className="footer__about">
          <p>
            BREAK is a demo store built in a{" "}
            <a href={site.madeBy.url}>breakfastz</a> episode. Nothing here is for sale; product photos are generated.
          </p>
          <p>
            PANTONE® is a trademark of Pantone LLC; this store is not connected to Pantone. The colour on screen is an estimate
            (#85CED1): compare a physical swatch before printing or dyeing anything. Sale prices are sample data.
          </p>
        </div>
      </div>
      <div className="footer__last">
        <p>{site.season} · by <a href={site.madeBy.url}>breakfastz</a></p>
        <a className="btn btn--small" href={site.repo}>Source code</a>
      </div>
    </footer>
  );
}
