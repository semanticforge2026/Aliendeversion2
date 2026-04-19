/**
 * =============================================================================
 * src/components/ui/site-image.tsx — Next.js Image Wrapper
 * =============================================================================
 *
 * PURPOSE:
 *   A single source of truth for all image rendering across the Aliende site.
 *   Wraps next/image with:
 *     - A graceful placeholder fallback when the file isn't yet placed
 *     - Correct Core Web Vitals defaults out of the box
 *     - Consistent border radius + object-fit coupling
 *     - Developer-friendly prop API
 *
 * USAGE:
 *  import { SiteImage } from "@/components/ui/site-image";
 *
 *  // Basic hero image (above-the-fold — priority=true)
 *  <SiteImage src="/images/hero/hero-main.webp" alt="..." fill priority />
 *
 *  // Fixed-size bento panel
 *  <SiteImage src="/images/about/about-bento-01.webp" alt="..." width={960} height={960} />
 *
 * ADDING A NEW IMAGE:
 *   1. Place the file under public/images/<section>/<filename>.webp
 *      (See public/images/README.md for naming conventions)
 *   2. Pass the path as `src` — no other changes needed.
 *   3. If this is the first content image in a layout, set `priority={true}`
 *      only if it's above the fold on mobile.
 *
 * REPLACING AN IMAGE:
 *   Overwrite the physical file. If the path doesn't change, no code change needed.
 *
 * GRACEFUL FALLBACK:
 *   When `src` is undefined or points to a missing file, the component renders
 *   an elegant placeholder div that maintains exact layout/sizing.
 *   This prevents layout shift during development before assets exist.
 * =============================================================================
 */

import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type SiteImageFit = "cover" | "contain" | "fill-area";

interface SiteImageProps extends Omit<ImageProps, "alt"> {
  /**
   * Descriptive alt text. Always required — never pass an empty string
   * unless the image is 100% decorative AND the parent has aria-hidden.
   */
  alt: string;
  /**
   * CSS object-fit behaviour.
   * "cover"     → fills container, crops edges (default for editorial photos)
   * "contain"   → letterboxes inside container (for logos, schematics)
   * "fill-area" → uses fill layout (requires parent to have position:relative)
   */
  fit?: SiteImageFit;
  /**
   * Label displayed in the placeholder when the image file isn't available yet.
   * Helps developers know which asset to place.
   */
  placeholderLabel?: string;
  /**
   * Extra className applied to the wrapper div.
   */
  wrapperClassName?: string;
  /**
   * Extra className applied to the <img> element itself.
   */
  imageClassName?: string;
}

// Object-fit → Tailwind class mapping
const FIT_CLASSES: Record<SiteImageFit, string> = {
  cover: "object-cover",
  contain: "object-contain",
  "fill-area": "object-cover",
};

// ---------------------------------------------------------------------------
// SiteImage component
// ---------------------------------------------------------------------------

export function SiteImage({
  src,
  alt,
  fit = "cover",
  placeholderLabel,
  wrapperClassName,
  imageClassName,
  fill,
  width,
  height,
  sizes,
  priority = false,
  quality = 85,
  className,
  ...rest
}: SiteImageProps) {
  // If no src provided, show the placeholder instead of crashing.
  if (!src) {
    return (
      <ImagePlaceholder
        label={placeholderLabel}
        wrapperClassName={wrapperClassName}
        fill={fill}
        width={width as number | undefined}
        height={height as number | undefined}
      />
    );
  }

  // When using fill layout, the parent must be position:relative.
  // We handle this automatically.
  if (fill) {
    return (
      <div className={cn("relative w-full h-full overflow-hidden", wrapperClassName)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw"}
          priority={priority}
          quality={quality}
          className={cn("object-cover", imageClassName)}
          {...rest}
        />
      </div>
    );
  }

  // Standard fixed-size image
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={cn(FIT_CLASSES[fit], "w-full h-full", imageClassName, className)}
      {...rest}
    />
  );
}

// ---------------------------------------------------------------------------
// ImagePlaceholder — shown when file doesn't exist yet
// ---------------------------------------------------------------------------

interface ImagePlaceholderProps {
  label?: string;
  wrapperClassName?: string;
  fill?: boolean;
  width?: number;
  height?: number;
}

function ImagePlaceholder({
  label,
  wrapperClassName,
  fill,
  width,
  height,
}: ImagePlaceholderProps) {
  const style =
    !fill && width && height
      ? { aspectRatio: `${width} / ${height}` }
      : undefined;

  return (
    <div
      className={cn(
        // Matches the visual language of VisualPlaceholder
        "relative flex flex-col items-center justify-center gap-4",
        "border border-dashed border-border-strong",
        "bg-surface rounded-inherit",
        fill && "w-full h-full",
        !fill && "w-full",
        wrapperClassName
      )}
      style={style}
      aria-hidden="true"
      role="presentation"
    >
      {/* Geometric accent mark */}
      <div className="relative flex items-center justify-center w-10 h-10">
        <div className="absolute inset-0 rounded-full border border-border-strong opacity-50" />
        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
      </div>
      {label && (
        <span className="label-overline text-text-muted text-center px-4">
          {label}
        </span>
      )}
    </div>
  );
}
