import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";

/**
 * Entrance on scroll: every element marked data-rise rises in once when it enters the viewport.
 * Elements stay visible if the script never runs; reduced motion skips the travel in CSS.
 */
export function useRise() {
  const { pathname, searchStr } = useLocation();
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-rise]:not(.is-risen)")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-risen");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el, i) => {
      el.classList.add("rise");
      el.style.setProperty("--rise-delay", `${(i % 4) * 70}ms`);
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname, searchStr]);
}
