import { useEffect, useRef, useState } from "react";

/**
 * The hero's colour chip rides down with the page (CSS sticky inside a track the height of the hero).
 * When it comes down to the title, the title moves aside to make room; it moves back when the chip goes up again.
 * Only listens to scroll while the hero is on screen.
 */
export function useChipAside() {
  const chip = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [aside, setAside] = useState(false);

  useEffect(() => {
    const c = chip.current, t = copy.current;
    if (!c || !t) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      // the title's top doesn't change when it slides aside, so this is stable both ways
      setAside(c.getBoundingClientRect().bottom > t.getBoundingClientRect().top - 24);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { addEventListener("scroll", onScroll, { passive: true }); check(); }
      else removeEventListener("scroll", onScroll);
    });
    io.observe(t);
    addEventListener("resize", onScroll);
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return { chip, copy, aside };
}
