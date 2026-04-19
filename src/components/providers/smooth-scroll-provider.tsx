"use client";

/**
 * Lenis smooth scroll — App Router friendly, client-only.
 *
 * - Skips entirely when `prefers-reduced-motion: reduce` (native scrolling, no Lenis).
 * - `anchors: true` keeps in-page hash / skip-link targets behaving predictably.
 * - `stopInertiaOnNavigate` helps SPA route changes feel crisp.
 * - Nested scroll regions (e.g. mobile overlay) opt out via `data-lenis-prevent` in CSS.
 *
 * See: globals.css `@import "lenis/dist/lenis.css"` for html/body sizing helpers.
 */

import * as React from "react";
import Lenis from "lenis";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  React.useEffect(() => {
    let lenis: Lenis | null = null;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncLenis = () => {
      lenis?.destroy();
      lenis = null;
      if (mq.matches) return;

      lenis = new Lenis({
        autoRaf: true,
        anchors: true,
        lerp: 0.082,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        stopInertiaOnNavigate: true,
      });
    };

    syncLenis();
    mq.addEventListener("change", syncLenis);

    return () => {
      mq.removeEventListener("change", syncLenis);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
