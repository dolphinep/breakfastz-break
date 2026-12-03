import { Price } from "@/components/Price";
import { Link } from "@tanstack/react-router";
import { colors } from "@/config/colors";
import { Minus, Plus, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { BreakClock } from "@/features/break-time/BreakClock";
import { baht, fieldOf, imageOf } from "@/features/catalog/products";
import { bag, useBag } from "./bag";

export function BagDrawer() {
  const { lines, subtotal, open } = useBag();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="bag-title"
      onClose={() => bag.setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && bag.setOpen(false)}
    >
      <div className="drawer__inner">
        <div className="drawer__head">
          <h2 id="bag-title">Your bag</h2>
          <button type="button" className="icon-btn" aria-label="Close bag" onClick={() => bag.setOpen(false)}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="drawer__empty">
            <p>Nothing in the bag yet.</p>
            <Link to="/shop" className="btn" onClick={() => bag.setOpen(false)}>See the collection</Link>
          </div>
        ) : (
          <>
            <ul className="drawer__lines">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.colour}-${l.size}`} className="line">
                  <span className="line__thumb" style={{ background: fieldOf(l.product, l.colour) }}>
                    <img src={imageOf(l.product, l.colour)} alt="" width={96} height={120} />
                  </span>
                  <span className="line__body">
                    <span className="line__name">{l.product.name}</span>
                    <span className="line__meta">{colors[l.colour].name} · size {l.size} · <Price p={l.product} /></span>
                    <span className="qty">
                      <button type="button" aria-label={`One less ${l.product.name}`} onClick={() => bag.setQty(l, l.qty - 1)}>
                        <Minus size={16} aria-hidden="true" />
                      </button>
                      <span aria-label="Quantity">{l.qty}</span>
                      <button type="button" aria-label={`One more ${l.product.name}`} onClick={() => bag.setQty(l, l.qty + 1)}>
                        <Plus size={16} aria-hidden="true" />
                      </button>
                    </span>
                  </span>
                  <span className="line__total">{baht(l.total)}</span>
                </li>
              ))}
            </ul>
            <div className="drawer__foot">
              <BreakClock compact />
              <p className="drawer__sum"><span>Subtotal</span><span>{baht(subtotal)}</span></p>
              <Link to="/checkout" className="btn btn--wide" onClick={() => bag.setOpen(false)}>Review order</Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
