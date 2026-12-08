"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const TARGETS = "[data-reveal]:not(.is-in), [data-reveal-group]:not(.is-in)";

/**
 * Fades sections in as they scroll into view. It marks [data-reveal] and [data-reveal-group]
 * elements with .is-in; the stagger for group children lives in CSS. It runs again after each
 * client-side navigation and picks up content that streams in later.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.revealReady = "true";

    if (!("IntersectionObserver" in window)) {
      root.classList.add("reveal-all");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.01 },
    );
    const observeAll = () => document.querySelectorAll(TARGETS).forEach((el) => io.observe(el));
    observeAll();

    // Suspense boundaries can stream in reveal targets after this effect has run.
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
