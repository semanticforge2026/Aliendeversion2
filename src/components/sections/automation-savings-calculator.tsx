"use client";

/**
 * AutomationSavingsCalculator — interactive operational ROI model for AI automation / avatars.
 *
 * All monetary outputs are illustrative; assumptions are centralized below for easy tuning.
 */

import * as React from "react";
import { useMotionValueEvent, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

// --- Economic assumptions (edit these for your pricing / industry vertical) ---
/** Fully loaded hourly cost for blended support + sales labor handling inquiries */
const BLENDED_HOURLY_USD = 85;

/**
 * Illustrative incremental monthly pipeline value per inquiry at full automation coverage,
 * scaled down linearly by coverage % — models responsiveness-led conversion lift.
 */
const BASE_PIPELINE_PER_INQUIRY_USD = 72;

/**
 * Weight on response latency when estimating reclaimable delay (0–1).
 * Higher = more savings attributed to slow baseline response times.
 */
const LATENCY_WEIGHT = 0.045;

/** Cap hours of average response delay considered in the latency term (avoid runaway tails) */
const MAX_RESPONSE_HOURS_FOR_MODEL = 14;

export interface AutomationInputs {
  monthlyInquiries: number;
  avgResponseHours: number;
  monthlyStaffHours: number;
  automationCoveragePct: number;
}

export function computeAutomationImpact(input: AutomationInputs) {
  const cov = clamp(input.automationCoveragePct / 100, 0, 1);

  // Repeatable routing / triage absorbed by automation + avatars
  const opsHoursSaved = input.monthlyStaffHours * cov;

  // Queue-wait clawback — scales with inquiries, baseline delay, and coverage
  const latencyHoursSaved =
    input.monthlyInquiries *
    Math.min(input.avgResponseHours, MAX_RESPONSE_HOURS_FOR_MODEL) *
    LATENCY_WEIGHT *
    cov;

  const hoursSavedTotal = opsHoursSaved + latencyHoursSaved;

  const monthlyOperationalSavingsUsd = hoursSavedTotal * BLENDED_HOURLY_USD;

  // Responsiveness / conversion proxy — stronger when inquiries and coverage rise
  const pipelineUpliftUsd =
    input.monthlyInquiries *
    cov *
    BASE_PIPELINE_PER_INQUIRY_USD *
    (1 + Math.min(input.avgResponseHours, 24) / 48);

  return {
    hoursSavedTotal,
    monthlyOperationalSavingsUsd,
    pipelineUpliftUsd,
  };
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

const SLIDER_FIELD =
  "flex h-11 w-full cursor-pointer appearance-none rounded-full bg-border-subtle accent-accent-deep transition-[height] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-40";

export interface AutomationSavingsCalculatorProps {
  className?: string;
}

export function AutomationSavingsCalculator({ className }: AutomationSavingsCalculatorProps) {
  const [monthlyInquiries, setMonthlyInquiries] = React.useState(480);
  const [avgResponseHours, setAvgResponseHours] = React.useState(6);
  const [monthlyStaffHours, setMonthlyStaffHours] = React.useState(220);
  const [automationCoveragePct, setAutomationCoveragePct] = React.useState(55);

  const result = React.useMemo(
    () =>
      computeAutomationImpact({
        monthlyInquiries,
        avgResponseHours,
        monthlyStaffHours,
        automationCoveragePct,
      }),
    [monthlyInquiries, avgResponseHours, monthlyStaffHours, automationCoveragePct]
  );

  return (
    <div
      className={cn(
        "surface-ambient overflow-hidden rounded-card border border-border-subtle/90 bg-surface-elevated shadow-premium",
        className
      )}
    >
      <div className="flex flex-col gap-10 p-8 md:p-10">
        <header className="space-y-3">
          <p className="label-overline text-text-muted">Operational impact model</p>
          <h3 className="heading-panel">
            Automation savings
          </h3>
          <p className="text-sm leading-relaxed text-text-secondary">
            Calibrate volume, labor load, latency, and coverage to surface modeled hours reclaimed, hard savings, and pipeline responsiveness uplifts tied to avatar-led automation.
          </p>
        </header>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-8">
            <SliderField
              id="inquiries"
              label="Customer and lead inquiries / month"
              ariaLabel="Monthly customer and lead inquiry volume"
              min={40}
              max={8000}
              step={20}
              value={monthlyInquiries}
              onChange={setMonthlyInquiries}
              formatValue={(v) => `${Math.round(v).toLocaleString()} / mo`}
            />
            <SliderField
              id="response"
              label="Average first response time (hours)"
              ariaLabel="Average first response time in hours before automation"
              min={1}
              max={36}
              step={1}
              value={avgResponseHours}
              onChange={setAvgResponseHours}
              formatValue={(v) => `${Math.round(v)} hrs`}
            />
            <SliderField
              id="staff-hours"
              label="Support and sales hours on inquiries / month"
              ariaLabel="Monthly support and sales staff hours spent on inquiries"
              min={20}
              max={600}
              step={10}
              value={monthlyStaffHours}
              onChange={setMonthlyStaffHours}
              formatValue={(v) => `${Math.round(v)} hrs`}
            />
            <SliderField
              id="coverage"
              label="Target automation and avatar coverage"
              ariaLabel="Target percentage of inquiries handled or accelerated by automation"
              min={15}
              max={100}
              step={5}
              value={automationCoveragePct}
              onChange={setAutomationCoveragePct}
              formatValue={(v) => `${Math.round(v)}%`}
            />
          </div>

          <output
            className="flex flex-col justify-center gap-6 rounded-card border border-border-strong bg-background/80 p-6 md:p-8"
            aria-live="polite"
            aria-atomic="true"
          >
            <MetricBlock
              label="Modeled hours saved / month"
              description="Labor and queue-wait time reclaimed through coverage and faster first response."
              value={result.hoursSavedTotal}
              format={(n) => `${smartRound(n)} hrs`}
            />
            <div className="h-px w-full bg-border-subtle" aria-hidden="true" />
            <MetricBlock
              label="Estimated monthly operational savings"
              description={`At $${BLENDED_HOURLY_USD}/hr blended cost — adjust constant in source for your vertical.`}
              value={result.monthlyOperationalSavingsUsd}
              format={(n) => formatUsd(n)}
            />
            <div className="h-px w-full bg-border-subtle" aria-hidden="true" />
            <MetricBlock
              label="Responsiveness and pipeline uplift (illustrative)"
              description="Incremental monthly value from faster qualification and conversion motion — illustrative, not GAAP revenue."
              value={result.pipelineUpliftUsd}
              format={(n) => formatUsd(n)}
            />
          </output>
        </div>
      </div>
    </div>
  );
}

function SliderField({
  id,
  label,
  ariaLabel,
  min,
  max,
  step,
  value,
  onChange,
  formatValue,
}: {
  id: string;
  label: React.ReactNode;
  ariaLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (n: number) => void;
  formatValue: (n: number) => string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-text-primary">
          {label}
        </label>
        <span className="font-heading text-lg tabular-nums tracking-tight text-accent-deep">
          {formatValue(value)}
        </span>
      </div>
      <input
        id={id}
        type="range"
        role="slider"
        className={SLIDER_FIELD}
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={ariaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={formatValue(value)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function MetricBlock({
  label,
  description,
  value,
  format,
}: {
  label: string;
  description: string;
  value: number;
  format: (n: number) => string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-text-muted">{label}</p>
      <AnimatedNumber value={value} format={format} className="font-heading text-4xl font-light tracking-tight text-text-primary md:text-[2.75rem]" />
      <p className="text-xs leading-relaxed text-text-secondary">{description}</p>
    </div>
  );
}

function AnimatedNumber({
  value,
  format,
  className,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const spring = useSpring(value, { stiffness: 95, damping: 26, mass: 0.35 });

  React.useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useMotionValueEvent(spring, "change", (latest) => {
    if (ref.current) {
      ref.current.textContent = format(latest);
    }
  });

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {format(value)}
    </span>
  );
}

function smartRound(n: number) {
  if (n >= 100) return Math.round(n);
  if (n >= 10) return Math.round(n * 10) / 10;
  return Math.round(n * 100) / 100;
}

function formatUsd(n: number) {
  const rounded = Math.round(n);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(rounded);
}
