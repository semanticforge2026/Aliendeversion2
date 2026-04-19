import * as React from "react";
import { Marquee } from "@/components/ui/marquee";
import { integrationsMarqueeItems } from "@/data/integrations-marquee";
import { cn } from "@/lib/utils";

/**
 * Premium trust strip — continuously surfaces stack / integration posture.
 */
export function IntegrationsMarqueeStrip({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn(
        "section-ambient border-y border-border-subtle bg-gradient-to-b from-background to-surface py-14 md:py-16",
        className
      )}
      aria-labelledby="integrations-marquee-heading"
      {...props}
    >
      <div className="container-premium mb-10 max-w-2xl text-center md:mx-auto">
        <h2 id="integrations-marquee-heading" className="label-overline text-text-muted">
          Orchestration fabric
        </h2>
        <p className="mt-3 font-heading text-xl font-light text-text-primary md:text-2xl [letter-spacing:var(--tracking-heading)]">
          Native interoperability across your enterprise stack.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          CRMs, service desks, cloud data planes, and collaboration surfaces — composed into deterministic execution paths without rip-and-replace disruption.
        </p>
      </div>
      <Marquee items={integrationsMarqueeItems} durationSec={46} />
    </section>
  );
}
