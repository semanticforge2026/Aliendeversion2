"use client";

/**
 * MagneticPrimary — subtle cursor-follow offset for primary CTAs.
 *
 * - Strength is intentionally low for a premium, restrained feel.
 * - Disabled when `prefers-reduced-motion: reduce` or coarse pointer (touch).
 * - Keyboard users are unaffected; focus rings remain on the actual control.
 */

import * as React from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

/** Pull distance multiplier — tweak for stronger/weaker magnetic pull */
const MAGNET_STRENGTH = 0.14;

export interface MagneticPrimaryProps {
  children: React.ReactNode;
  /** Set false for rare cases (e.g. dense UI) */
  enabled?: boolean;
  className?: string;
}

export function MagneticPrimary({
  children,
  enabled = true,
  className,
}: MagneticPrimaryProps) {
  const reduceMotion = useReducedMotion();
  const [coarsePointer, setCoarsePointer] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarsePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const active = enabled && !reduceMotion && !coarsePointer;

  const x = useSpring(0, springConfigForReduced(reduceMotion));
  const y = useSpring(0, springConfigForReduced(reduceMotion));

  const containerRef = React.useRef<HTMLDivElement>(null);

  const handlePointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!active || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((event.clientX - cx) * MAGNET_STRENGTH);
      y.set((event.clientY - cy) * MAGNET_STRENGTH);
    },
    [active, x, y]
  );

  const reset = React.useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <div
      ref={containerRef}
      className={className}
      onPointerMove={active ? handlePointerMove : undefined}
      onPointerLeave={active ? reset : undefined}
      onPointerCancel={active ? reset : undefined}
      style={{ touchAction: "manipulation" }}
    >
      <motion.div style={{ x, y }} className="inline-flex max-w-full justify-center">
        {children}
      </motion.div>
    </div>
  );
}

function springConfigForReduced(reduceMotion: boolean | null) {
  if (reduceMotion) {
    return { stiffness: 500, damping: 50, mass: 0.2 };
  }
  return { stiffness: 380, damping: 28, mass: 0.35 };
}
