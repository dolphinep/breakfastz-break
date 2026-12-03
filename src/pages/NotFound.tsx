import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <section className="page notfound">
      <h1>This wave already broke.</h1>
      <p>The page you were looking for is not here.</p>
      <Link to="/shop" className="btn">See the collection</Link>
    </section>
  );
}
