import { Link } from "@tanstack/react-router";
import { DEFAULT_FIT } from "@/features/fit/outfit";
import { ShoppingBag } from "lucide-react";
import { bag, useBag } from "@/features/bag/bag";

function BagButton() {
  const { count } = useBag();
  return (
    <button type="button" className="nav__link nav__bag" onClick={() => bag.setOpen(true)}>
      <ShoppingBag size={18} aria-hidden="true" />
      Bag <span className="nav__count">{count}</span>
    </button>
  );
}

/** Luxury-house header: collection links left, the name centred, colour and bag right. */
export function Header() {
  return (
    <header className="header">
      <nav className="nav nav--left" aria-label="Collection">
        <Link to="/shop" search={{ c: "jackets" }} className="nav__link">Jackets</Link>
        <Link to="/shop" search={{ c: "trousers" }} className="nav__link">Trousers</Link>
        <Link to="/shop" search={{}} className="nav__link" activeOptions={{ includeSearch: true }}>All</Link>
        <Link to="/fit" search={DEFAULT_FIT} className="nav__link">Fitting room</Link>
      </nav>
      <Link to="/" className="wordmark" aria-label="BREAK, home">BREAK</Link>
      <nav className="nav nav--right" aria-label="Site">
        <Link to="/" hash="lookbook" className="nav__link" activeOptions={{ includeHash: true }}>Lookbook</Link>
        <Link to="/" hash="colour" className="nav__link" activeOptions={{ includeHash: true }}>The colour</Link>
        <BagButton />
      </nav>
    </header>
  );
}
