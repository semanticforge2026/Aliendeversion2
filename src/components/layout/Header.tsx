"use client";

/**
 * Header — Sticky navigation with scroll-compressed chrome and elevated primary CTA.
 *
 * ACCESSIBILITY:
 *   - <nav> has aria-label="Main navigation"
 *   - Mobile toggle uses aria-expanded + aria-controls
 *   - Scroll state is decorative; landmarks and links remain semantic
 */

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/config";
import { PrimaryLink } from "@/components/ui/primary-link";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/solutions/logistics", label: "Solutions" },
  { href: "/about", label: "About" },
] as const;

const SCROLL_COMPRESS_AT = 40;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setIsScrolled(y > SCROLL_COMPRESS_AT);
  });

  React.useEffect(() => {
    queueMicrotask(() => setMobileOpen(false));
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <motion.header
        initial={false}
        animate={{
          boxShadow: isScrolled
            ? "0 12px 40px -24px rgba(139, 107, 67, 0.15), inset 0 1px 0 rgba(255,255,255,0.65)"
            : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-[border-color,background-color] duration-300 ease-out",
          isScrolled
            ? "border-border-subtle bg-surface/93"
            : "border-transparent bg-surface/70"
        )}
        role="banner"
      >
        <motion.div
          className="container-premium flex items-center justify-between gap-4"
          initial={false}
          animate={{
            paddingTop: isScrolled ? 10 : 20,
            paddingBottom: isScrolled ? 10 : 20,
          }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="/"
            className={cn(
              "font-heading font-semibold tracking-tight text-text-primary transition-opacity hover:opacity-75 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
              isScrolled ? "text-lg" : "text-xl"
            )}
            aria-label={`${siteConfig.name} — Home`}
          >
            {siteConfig.name}
            <span className="text-accent">.</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7 lg:gap-8">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "text-sm font-medium tracking-wide transition-colors duration-150 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                    isActive
                      ? "text-text-primary"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <PrimaryLink
              href="/contact"
              magnetic
              className={cn(
                "transition-[padding,font-size,box-shadow,border-color] duration-300 ease-out",
                isScrolled
                  ? "px-5 py-2 text-xs font-semibold tracking-wide shadow-[0_10px_28px_-8px_rgba(139,107,67,0.4)] ring-1 ring-accent/35"
                  : "px-6 py-2.5 text-sm font-medium"
              )}
            >
              Get Started
            </PrimaryLink>
          </div>

          <button
            type="button"
            className="md:hidden flex items-center justify-center rounded-md p-2 text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </motion.div>
      </motion.header>

      {mobileOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col bg-surface pt-[5.25rem] md:hidden"
        >
          <div
            className="absolute inset-0 bg-background/50 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />

          <nav
            aria-label="Mobile main navigation"
            data-lenis-prevent
            className="relative z-10 flex h-full flex-col overflow-auto border-t border-border-subtle bg-surface px-5 pb-12 pt-8"
          >
            <ul className="flex-1 space-y-1">
              {NAV_LINKS.map(({ href, label }) => {
                const isActive = pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex w-full items-center rounded-lg px-4 py-3.5 text-base font-medium transition-colors",
                        isActive
                          ? "bg-accent-wash text-text-primary"
                          : "text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                      )}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-border-subtle pt-6">
              <PrimaryLink
                href="/contact"
                magnetic
                className="w-full justify-center py-4 text-base font-medium"
              >
                Book Consultation
              </PrimaryLink>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
