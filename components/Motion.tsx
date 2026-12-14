"use client";

import { useEffect } from "react";

const targets = "section>h2,section>.sub,.role,.card,.skills>div,.contact,.strip>div";

/** Eases sections into view as they scroll on screen. Skipped when the visitor prefers reduced motion. */
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add("in");
            io.unobserve(x.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll<HTMLElement>(targets).forEach((el, i) => {
      el.classList.add("rv");
      el.style.setProperty("--d", `${(i % 4) * 0.08}s`);
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
