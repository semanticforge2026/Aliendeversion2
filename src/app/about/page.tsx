/**
 * /about — Aliende Corporate Story Page
 * ========================================
 * Hyper-premium Bento Box layout telling the Aliende story:
 *   - What Aliende is
 *   - AI Automation engine
 *   - Avatar-as-a-Service infrastructure
 *   - Why businesses trust and buy from the platform
 *
 * ARCHITECTURE:
 *   - RSC (React Server Component) — zero client-side JS overhead.
 *   - BentoGrid + BentoCard are "use client" for Framer Motion; this parent
 *     stays a server component since it passes only serializable children.
 *   - 12-column grid system for maximum asymmetric flexibility.
 *   - Mobile: single column stack.
 *   - Tablet (md): 4-column with card spans.
 *   - Desktop (lg): 12-column with rich asymmetric layout.
 *
 * CONTENT BLOCKS (in visual reading order):
 *   Row 1: [Hero — 8col] [Visual Pulse — 4col]
 *   Row 2: [Marketplace — 4col] [Automation — 4col] [Stats — 4col]
 *   Row 3: [AaaS — full 12col]
 *   Row 4: [ROI / Why Matters — 5col] [Dark: Target — 4col] [Visual Bar — 3col]
 *   Row 5: [Trust Philosophy — 8col] [Visual — 4col]
 */

import type { Metadata } from "next";
import { aboutMetadata } from "@/lib/metadata";
import { BentoGrid, BentoCard, VisualPlaceholder } from "@/components/ui/bento-grid";
import { CTABand } from "@/components/blocks";

export const metadata: Metadata = {
  ...aboutMetadata,
  title: "About Aliende | AI Automation & Avatar-as-a-Service Platform",
  description:
    "Discover how Aliende engineers deterministic AI automation systems and photorealistic Avatar-as-a-Service infrastructure for modern enterprise operators.",
};

// ---------------------------------------------------------------------------
// Stat — small inline metric used in the stats card
// ---------------------------------------------------------------------------
function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-heading text-4xl md:text-5xl font-light tracking-tight text-text-primary leading-none">
        {value}
      </span>
      <span className="label-overline">{label}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// AccentLine — Thin horizontal rule that grounds section headers
// ---------------------------------------------------------------------------
function AccentLine({ className }: { className?: string }) {
  return (
    <div
      className={`h-px w-10 bg-accent shrink-0 ${className ?? ""}`}
      aria-hidden="true"
    />
  );
}

// ---------------------------------------------------------------------------
// SectionLabel — Consistently styled overline label for each card
// ---------------------------------------------------------------------------
function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`label-overline text-text-muted mb-3 ${className ?? ""}`}>
      {children}
    </p>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function AboutPage() {
  return (
    <>
      {/*
        Page-level header sits above the grid — provides the h1 for SEO
        and sets the editorial reading intent immediately.
      */}
      <header className="bg-background pt-20 md:pt-28 lg:pt-32 pb-12 md:pb-16 lg:pb-20">
        <div className="container-premium">
          <p className="label-overline mb-6 text-accent">About Aliende</p>
          <h1 className="heading-1 max-w-5xl text-balance">
            We build the deterministic infrastructure modern enterprises demand.
          </h1>
        </div>
      </header>

      {/* Bento Grid Canvas */}
      <main
        id="main-content"
        className="bg-background pb-20 md:pb-28 lg:pb-32"
        aria-label="About Aliende"
      >
        <div className="container-premium">
          <BentoGrid>
            {/* =============================================================
              ROW 1: Hero intro + Visual Pulse
              [8col] [4col]
            ============================================================= */}

            {/* Card 1 — Who we are */}
            <BentoCard className="md:col-span-4 lg:col-span-8 bg-surface min-h-[380px] justify-between gap-12">
              <div className="space-y-4">
                <SectionLabel>Company Mission</SectionLabel>
                <AccentLine />
                <h2 className="font-heading text-3xl md:text-4xl lg:text-[2.75rem] font-light tracking-tight text-text-primary text-balance leading-[1.1] max-w-xl">
                  Bridging the gap between speculative AI potential and operational reality.
                </h2>
              </div>
              <p className="body-large max-w-2xl">
                Aliende was founded on a singular premise: genuine enterprise automation requires more than probabilistic chatbots. We sit at the intersection of high-throughput workflow architecture and photorealistic digital human representation — deploying infrastructure that processes millions of decisions silently, securely, and without variance.
              </p>
            </BentoCard>

            {/* Visual Placeholder 1 — Pulse Node */}
            <VisualPlaceholder
              label="Infrastructure Schematic"
              className="md:col-span-4 lg:col-span-4 min-h-[320px] md:min-h-0"
              decoration={
                <div className="relative flex items-center justify-center w-20 h-20">
                  <div className="absolute inset-0 rounded-full border border-border-strong opacity-40" />
                  <div className="absolute inset-2 rounded-full border border-border-subtle opacity-60" />
                  <div className="absolute inset-4 rounded-full border border-accent/30" />
                  <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                </div>
              }
            />

            {/* =============================================================
              ROW 2: Marketplace + Automation Engine + Stats
              [4col] [4col] [4col]
            ============================================================= */}

            {/* Card 2 — The Marketplace Model */}
            <BentoCard className="md:col-span-2 lg:col-span-4 justify-between gap-10">
              <div className="space-y-4">
                <SectionLabel>The Platform Model</SectionLabel>
                <AccentLine />
                <h3 className="heading-3">
                  Curated, modular AI marketplace.
                </h3>
              </div>
              <p className="body-base">
                Instead of endless bespoke prototyping, we provide a hyper-premium marketplace of pre-configured, production-ready AI agents. Every module integrates surgically into standard enterprise architecture — delivering instant capability without classical engineering overhead.
              </p>
            </BentoCard>

            {/* Card 3 — Automation Engine */}
            <BentoCard className="md:col-span-2 lg:col-span-4 justify-between gap-10">
              <div className="space-y-4">
                <SectionLabel className="text-accent">Underlying Infrastructure</SectionLabel>
                <AccentLine />
                <h3 className="heading-3">
                  The deterministic engine.
                </h3>
              </div>
              <p className="body-base">
                Our core is a high-throughput sequential router connecting localized language models, vector databases, and rigid business logic. Lead routing, CRM synchronization, and back-office tasks are executed with measurably zero variance — every single time.
              </p>
            </BentoCard>

            {/* Card 4 — Metrics Strip */}
            <BentoCard className="md:col-span-4 lg:col-span-4 bg-surface justify-center gap-10">
              <SectionLabel>Platform Performance</SectionLabel>
              <div className="grid grid-cols-2 gap-y-10 gap-x-6">
                <Stat value="14M+" label="Tasks Automated" />
                <Stat value="99.9%" label="Uptime Rate" />
                <Stat value="< 50ms" label="Inference Latency" />
                <Stat value="2.4×" label="Average Client ROI" />
              </div>
            </BentoCard>

            {/* =============================================================
              ROW 3: Avatar-as-a-Service — Full Width Feature Card
              [12col]
            ============================================================= */}

            {/* Card 5 — AaaS Feature */}
            <BentoCard
              className="md:col-span-4 lg:col-span-12 bg-text-primary border-text-primary"
            >
              <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start lg:items-center">
                {/* Copy */}
                <div className="flex-1 space-y-8">
                  <div>
                    <p className="label-overline text-white/50 mb-4">
                      Digital Human Infrastructure
                    </p>
                    <AccentLine />
                  </div>
                  <h3 className="font-heading text-3xl md:text-4xl font-light tracking-tight text-white text-balance leading-[1.1] max-w-lg">
                    Avatar-as-a-Service.
                  </h3>
                  <p className="body-large text-white/70 max-w-xl">
                    We engineer photorealistic digital representatives capable of scaling your corporate communications, sales outreach, customer onboarding, and educational content — without expanding headcount or compromising brand precision.
                  </p>
                  <ul className="space-y-4 border-t border-white/10 pt-8" aria-label="Avatar-as-a-Service capabilities">
                    {[
                      "Scalable executive video communications",
                      "Multilingual product and sales enablement",
                      "Continuous training and onboarding delivery",
                      "Always-on, brand-safe customer experience",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-4">
                        <span
                          className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-white/80 leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Panel */}
                <div className="lg:w-[42%] w-full min-h-[320px] bg-white/5 border border-white/10 rounded-[16px] flex flex-col items-center justify-center p-8 gap-6">
                  <div className="w-full flex-1 border border-dashed border-white/20 rounded-xl flex items-center justify-center">
                    <p className="label-overline text-white/30">Digital Human Preview</p>
                  </div>
                  <p className="label-overline text-white/30 text-center">
                    Photorealistic Avatar Render
                  </p>
                </div>
              </div>
            </BentoCard>

            {/* =============================================================
              ROW 4: ROI + Target Clients + Visual
              [5col] [4col] [3col]
            ============================================================= */}

            {/* Card 6 — Why This Matters / ROI */}
            <BentoCard className="md:col-span-2 lg:col-span-5 justify-between gap-10">
              <div className="space-y-4">
                <SectionLabel>The Strategic Advantage</SectionLabel>
                <AccentLine />
                <h3 className="heading-3">
                  Compounding return on automation.
                </h3>
              </div>
              <p className="body-base">
                By eliminating manual repetition and maintaining zero-variance output, our infrastructure drives compounding ROI. Customer responsiveness scales infinitely, human operators are freed for high-variance strategic work, and your operational floor becomes permanently higher than before.
              </p>
            </BentoCard>

            {/* Card 7 — Built for Modern Businesses */}
            <BentoCard className="md:col-span-2 lg:col-span-4 bg-accent-wash border-accent/20 justify-between gap-10">
              <div className="space-y-4">
                <SectionLabel className="text-accent-deep">Ideal Partners</SectionLabel>
                <AccentLine />
                <h3 className="heading-3">
                  Built for exacting operators.
                </h3>
              </div>
              <p className="body-base text-text-primary">
                We partner directly with lean venture-backed product companies, global logistics operators, and private wealth advisory firms — organizations that treat operational precision as a core competitive moat, not an overhead category.
              </p>
            </BentoCard>

            {/* Visual Placeholder 2 — Bar rhythm */}
            <VisualPlaceholder
              label="Performance Graph"
              className="md:col-span-4 lg:col-span-3 min-h-[280px] md:min-h-0"
              decoration={
                <div className="flex gap-2 items-end h-16">
                  {[4, 8, 6, 12, 9, 14, 11].map((h, i) => (
                    <div
                      key={i}
                      className="w-2 rounded-t-sm"
                      style={{
                        height: `${h * 4}px`,
                        backgroundColor: i === 5 ? "var(--color-accent)" : "var(--color-border-strong)",
                      }}
                    />
                  ))}
                </div>
              }
            />

            {/* =============================================================
              ROW 5: Execution Philosophy + Visual
              [8col] [4col]
            ============================================================= */}

            {/* Card 8 — Trust / Execution Philosophy */}
            <BentoCard className="md:col-span-4 lg:col-span-8 bg-surface justify-between gap-12 min-h-[360px]">
              <div className="space-y-4">
                <SectionLabel>Our Execution Philosophy</SectionLabel>
                <AccentLine />
                <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl font-light tracking-tight text-text-primary text-balance leading-[1.15] max-w-2xl">
                  Uncompromising standards. No vaporware. No exceptions.
                </h3>
              </div>
              <div className="space-y-8">
                <p className="body-large max-w-2xl">
                  Every agent deployed through the Aliende platform undergoes mandatory compliance scrubbing, latency benchmarking, and adversarial testing. We operate VPC-first, ensuring your proprietary data never indexes a third-party commercial model.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-border-subtle pt-8">
                  {[
                    { key: "VPC First", detail: "Data stays on your infrastructure" },
                    { key: "Zero Retention", detail: "Globally enforced data policies" },
                    { key: "Deterministic", detail: "Measurably consistent output" },
                  ].map((item) => (
                    <div key={item.key} className="space-y-2">
                      <p className="font-heading font-semibold text-base text-text-primary tracking-tight">
                        {item.key}
                      </p>
                      <p className="text-xs text-text-muted leading-snug">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </BentoCard>

            {/* Visual Placeholder 3 — Network nodes */}
            <VisualPlaceholder
              label="System Architecture"
              className="md:col-span-4 lg:col-span-4 min-h-[320px] md:min-h-0"
              decoration={
                <div className="relative w-20 h-20 flex items-center justify-center">
                  {/* Outer ring */}
                  <div className="absolute inset-0 border border-border-subtle rounded-full" />
                  {/* Mid ring */}
                  <div className="absolute inset-3 border border-border-strong rounded-full" />
                  {/* Center */}
                  <div className="w-3.5 h-3.5 rounded-full bg-accent-wash border border-accent/40 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-accent" />
                  </div>
                  {/* 4 nodes at cardinal positions */}
                  {[0, 90, 180, 270].map((deg) => (
                    <div
                      key={deg}
                      className="absolute w-2 h-2 rounded-full border border-border-strong bg-surface-elevated"
                      style={{
                        top: "50%",
                        left: "50%",
                        transform: `rotate(${deg}deg) translateX(38px) translateY(-50%)`,
                      }}
                    />
                  ))}
                </div>
              }
            />
          </BentoGrid>
        </div>
      </main>

      {/* Final CTA */}
      <CTABand
        heading="Ready to deploy precision AI into your operations?"
        body="Book a technical consultation. We will map your highest-yield automation vectors and present a deterministic deployment architecture within ten business days."
        buttonText="Book Consultation"
        buttonHref="/contact"
      />
    </>
  );
}
