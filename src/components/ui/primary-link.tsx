"use client";

/**
 * PrimaryLink — Next.js Link styled as `.btn-primary` with optional magnetic hover.
 * Prefer this over nesting `<Link><PrimaryButton /></Link>` (invalid interactive nesting).
 */

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { MagneticPrimary } from "@/components/ui/magnetic-primary";

export type PrimaryLinkProps = React.ComponentPropsWithoutRef<typeof Link> & {
  /** Default true; set false to match form-style static buttons */
  magnetic?: boolean;
};

export const PrimaryLink = React.forwardRef<HTMLAnchorElement, PrimaryLinkProps>(
  ({ className, children, magnetic = true, href, ...props }, ref) => {
    const link = (
      <Link
        ref={ref}
        href={href}
        className={cn(
          "btn-primary focus-visible:ring-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className
        )}
        {...props}
      >
        {children}
      </Link>
    );

    if (magnetic) {
      return <MagneticPrimary className="inline-flex">{link}</MagneticPrimary>;
    }
    return link;
  }
);
PrimaryLink.displayName = "PrimaryLink";
