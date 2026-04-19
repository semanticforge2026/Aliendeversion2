"use client";

/**
 * Seamless horizontal marquee — duplicate track for infinite loop.
 * Respects prefers-reduced-motion (static wrap). Pauses on hover (pointer fine only).
 */

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  items: readonly string[];
  /** Seconds for a full loop (lower = faster). */
  durationSec?: number;
  /** Gap between items (Tailwind gap class fragment, e.g. "16") */
  gapClass?: string;
}

export function Marquee({
  items,
  durationSec = 42,
  gapClass = "gap-16",
  className,
  ...props
}: MarqueeProps) {
  const reduceMotion = useReducedMotion();
  const list = React.useMemo(() => items.filter(Boolean), [items]);

  if (list.length === 0) return null;

  if (reduceMotion) {
    return (
      <div
        className={cn("w-full", className)}
        role="list"
        aria-label="Technology and integration partners"
        {...props}
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 px-4">
          {list.map((label) => (
            <li
              key={label}
              role="listitem"
              className="label-overline text-text-secondary whitespace-nowrap tracking-[0.14em]"
            >
              {label}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div
      className={cn("marquee-root group/marquee w-full overflow-hidden", className)}
      role="presentation"
      {...props}
    >
      <p id="marquee-desc" className="sr-only">
        Scrolling list of systems and platforms we integrate with. Motion pauses on hover.
      </p>
      <div
        className="marquee-track flex w-max animate-marquee-scroll"
        style={
          {
            ["--marquee-duration" as string]: `${durationSec}s`,
          } as React.CSSProperties
        }
        aria-hidden="true"
      >
        <MarqueeRow items={list} gapClass={gapClass} />
        <MarqueeRow items={list} gapClass={gapClass} />
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  gapClass,
}: {
  items: readonly string[];
  gapClass: string;
}) {
  return (
    <ul
      className={cn("flex shrink-0 items-center", gapClass, "pr-16 md:pr-24")}
    >
      {items.map((label) => (
        <li
          key={label}
          className="label-overline text-text-secondary/90 whitespace-nowrap tracking-[0.14em] select-none"
        >
          {label}
        </li>
      ))}
    </ul>
  );
}
