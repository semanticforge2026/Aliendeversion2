"use client";

/**
 * Bento Grid Component System
 * ============================
 * Reusable primitives for asymmetric editorial grid layouts.
 *
 * DESIGN GUARDRAILS:
 *   - BentoGrid orchestrates stagger timing — do NOT add motion.div inside children
 *     unless it is a secondary animation (e.g. a hover state).
 *   - BentoCard uses `motion.article` for semantic correctness.
 *   - Column spans are applied via className on BentoCard (e.g. `md:col-span-2`).
 *   - Padding is a base 8 md:10 lg:12, override via className for special cards.
 *
 * MOTION RULES:
 *   - staggerChildren: 0.08s — subtle, refined, not bouncy.
 *   - y translation: 20px only — barely visible motion keeps it editorial.
 *   - ease: [0.16, 1, 0.3, 1] — fast-in, slow-settle. Premium feel.
 *   - No spring physics (bouncy = cheap).
 *   - useReducedMotion collapses all animation to instant.
 */

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Animation variant definitions — defined once, shared across both components
// ---------------------------------------------------------------------------

const CONTAINER_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween" as const,
      ease: [0.16, 1, 0.3, 1],
      duration: 0.7,
    },
  },
};

// ---------------------------------------------------------------------------
// BentoGrid
// ---------------------------------------------------------------------------

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
  /**
   * Viewport trigger margin — negative value means the animation
   * fires slightly before the element enters the viewport.
   */
  viewportMargin?: string;
}

export function BentoGrid({
  children,
  className,
  viewportMargin = "-80px",
}: BentoGridProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      role="list"
      /* When reduced motion is preferred, skip animation — show instantly */
      variants={shouldReduceMotion ? undefined : CONTAINER_VARIANTS}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: viewportMargin }}
      className={cn(
        // 4-column base grid; cards control their own col-span
        "grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12",
        "gap-3 md:gap-4 lg:gap-5",
        "w-full",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// BentoCard
// ---------------------------------------------------------------------------

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  /** Set true to render as a div instead of article (for visual/decorative cards) */
  asDiv?: boolean;
  /** Optional: remove default padding entirely */
  noPadding?: boolean;
}

const SHARED_CARD_CLASSES = (noPadding: boolean, className?: string) =>
  cn(
    "relative flex flex-col overflow-hidden",
    "rounded-[20px]",
    "border border-border-subtle",
    "bg-surface-elevated",
    !noPadding && "p-8 md:p-10 lg:p-12",
    "transition-[border-color,box-shadow] duration-500",
    "hover:border-border-strong hover:shadow-premium",
    className
  );

export function BentoCard({
  children,
  className,
  asDiv = false,
  noPadding = false,
}: BentoCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? undefined : CARD_VARIANTS;
  const sharedClasses = SHARED_CARD_CLASSES(noPadding, className);

  if (asDiv) {
    return (
      <motion.div
        role="listitem"
        variants={variants}
        className={sharedClasses}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.article
      role="listitem"
      variants={variants}
      className={sharedClasses}
    >
      {children}
    </motion.article>
  );
}


// ---------------------------------------------------------------------------
// VisualPlaceholder — Elegant media panels for future imagery
// ---------------------------------------------------------------------------

interface VisualPlaceholderProps {
  label?: string;
  className?: string;
  /** Decorative element to render inside */
  decoration?: React.ReactNode;
}

export function VisualPlaceholder({
  label = "Visual Asset",
  className,
  decoration,
}: VisualPlaceholderProps) {
  return (
    <BentoCard
      asDiv
      className={cn(
        "items-center justify-center",
        "border-dashed border-border-strong",
        "bg-surface",
        className
      )}
    >
      <div className="flex flex-col items-center justify-center gap-5 h-full select-none">
        {decoration ?? <DefaultDecoration />}
        <span className="label-overline text-text-muted">{label}</span>
      </div>
    </BentoCard>
  );
}

/** Restrained default decoration — no icons, just geometric mark */
function DefaultDecoration() {
  return (
    <div className="relative flex items-center justify-center w-12 h-12">
      <div className="absolute w-12 h-12 rounded-full border border-border-strong" />
      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
    </div>
  );
}
