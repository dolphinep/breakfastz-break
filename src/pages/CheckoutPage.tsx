import { Link } from "@tanstack/react-router";
import { colors } from "@/config/colors";
import { useState } from "react";
import { site } from "@/config/site";
import { bag, useBag } from "@/features/bag/bag";
import { BreakClock } from "@/features/break-time/BreakClock";
import { shippingFor } from "@/features/break-time/breakTime";
import { useNow } from "@/features/break-time/useNow";
import { baht, fieldOf, imageOf } from "@/features/catalog/products";

/** Order summary only. This demo store takes no payment and collects no personal details. */
export function CheckoutPage() {
  const { lines, subtotal } = useBag();
  const now = useNow();
  const [done, setDone] = useState(false);
  const shipping = shippingFor(subtotal, now);

  if (done) {
    return (
      <section className="page checkout" aria-labelledby="done-title">
        <h1 id="done-title">That was the whole demo.</h1>
        <p className="checkout__lead">
          BREAK is a sample store from a breakfastz episode, so no order was placed and nothing was charged.
        </p>
        <p><a className="btn" href={site.repo}>See how it was built</a></p>
      </section>
    );
  }

  return (
    <section className="page checkout" aria-labelledby="checkout-title">
      <h1 id="checkout-title">Your order</h1>
      {lines.length === 0 ? (
        <p>Your bag is empty. <Link to="/shop">See the collection</Link>.</p>
      ) : (
        <div className="checkout__grid">
          <table className="summary">
            <caption className="sr-only">Items in your order</caption>
            <thead>
              <tr><th scope="col">Piece</th><th scope="col">Size</th><th scope="col">Qty</th><th scope="col">Price</th></tr>
            </thead>
            <tbody>
              {lines.map((l) => (
                <tr key={`${l.slug}-${l.colour}-${l.size}`}>
                  <td>
                    <span className="summary__item">
                      <span className="line__thumb" style={{ background: fieldOf(l.product, l.colour) }}>
                        <img src={imageOf(l.product, l.colour)} alt="" width={64} height={80} />
                      </span>
                      <span>
                        {l.product.name}
                        <span className="summary__colour">{colors[l.colour].name}</span>
                      </span>
                    </span>
                  </td>
                  <td>{l.size}</td>
                  <td>{l.qty}</td>
                  <td>{baht(l.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="totals">
            <p><span>Subtotal</span><span>{baht(subtotal)}</span></p>
            <p><span>Shipping</span><span>{shipping === 0 ? "Free" : baht(shipping)}</span></p>
            <p className="totals__grand"><span>Total</span><span>{baht(subtotal + shipping)}</span></p>
            <BreakClock compact />
            <p className="totals__demo">
              This is a demo store: it takes no payment and asks for no details.
            </p>
            <button type="button" className="btn btn--wide" onClick={() => { bag.clear(); setDone(true); }}>
              Finish the demo
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
