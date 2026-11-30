"use client";

import { useEffect } from "react";

/* ScrollReveal: one tiny IntersectionObserver for the whole site.
   Any element with [data-reveal] starts hidden (see globals.css) and gets
   .is-visible the first time it scrolls into view, then is unobserved.
   Staggering comes from --reveal-delay set inline or in CSS. No library,
   no scroll listener, no re-renders. If IntersectionObserver is missing,
   everything is shown immediately instead of staying hidden. */
export function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
