"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* ScrollReveal: one tiny IntersectionObserver for the whole site.
   Any element with [data-reveal] gets .is-visible the first time it scrolls
   into view, then is unobserved. Staggering comes from --reveal-delay set
   inline or in CSS. No library, no scroll listener, no re-renders.

   BUG FIX (PR #5, found on mobile): the first version ran its effect once
   (useEffect with []) in the root layout. Next.js App Router keeps the
   layout mounted across client-side navigation, so pages navigated to
   afterwards were never queried or observed — while plain CSS hid every
   [data-reveal] by default (opacity: 0). Result: headings showed, but the
   form/cards/links below them stayed blank forever on /contact, /projects
   and /about. The fix makes reveals progressive enhancement only:
   - The hidden state now applies ONLY when JS has actually run: this effect
     adds .js-reveal to <html> first, and globals.css gates opacity: 0 on
     html.js-reveal. No JS, or JS failing to load, shows everything.
   - The effect re-runs on every pathname change, and a MutationObserver
     picks up [data-reveal] elements added after mount, so navigated-to
     pages are observed too.
   - Fail-safes: if IntersectionObserver is missing, reveal everything at
     once; after 1s, reveal anything already in the viewport the observer
     missed; after 3s, reveal everything still hidden, so content can never
     stay invisible. The 3s net only costs the animation for elements the
     user has not scrolled to yet — they simply appear when reached. */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js-reveal");

    const revealAll = () => {
      document
        .querySelectorAll("[data-reveal]:not(.is-visible)")
        .forEach((el) => el.classList.add("is-visible"));
    };

    if (!("IntersectionObserver" in window)) {
      revealAll();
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

    const seen = new WeakSet<Element>();
    const observeNew = () => {
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          observer.observe(el);
        }
      });
    };
    observeNew();

    // Pages arrive after this component mounts (client-side navigation,
    // hydration), so watch for newly added [data-reveal] elements.
    const mutations = new MutationObserver(observeNew);
    if (document.body) {
      mutations.observe(document.body, { childList: true, subtree: true });
    }

    // Fail-safe 1: anything already in the viewport that the observer
    // somehow missed is revealed after 1s.
    const viewportSweep = window.setTimeout(() => {
      document
        .querySelectorAll("[data-reveal]:not(.is-visible)")
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
    }, 1000);

    // Fail-safe 2: nothing may stay hidden. Reveal everything left after 3s.
    const safetyNet = window.setTimeout(revealAll, 3000);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.clearTimeout(viewportSweep);
      window.clearTimeout(safetyNet);
    };
  }, [pathname]);

  return null;
}
