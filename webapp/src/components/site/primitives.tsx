import type * as React from "react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

/**
 * Layout and type primitives from DESIGN.md §3 and §4.
 *
 * Container widths are OUTER widths, inclusive of gutters (§4.1): gutters are
 * 1.5rem phone / 2rem tablet / 4rem desktop.
 */

export function Wrap({
  className,
  width = "wide",
  ...props
}: React.ComponentProps<"div"> & { width?: "wide" | "page" | "text" }) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-8 lg:px-16",
        width === "wide" && "max-w-[80rem]",
        width === "page" && "max-w-[62rem]",
        width === "text" && "max-w-[42rem]",
        className
      )}
      {...props}
    />
  );
}

/**
 * §4.3 — `Section` takes HALF the rhythm top and bottom, so two adjacent sections
 * sum to the full figure. `SectionFill` (a tinted or dark band) takes the full
 * figure, so the band has room to breathe.
 */
export function Section({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("py-5 lg:py-12", className)} {...props} />;
}

export function SectionFill({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("py-10 lg:py-24", className)} {...props} />;
}

/** §3.3 — uppercase section label. The only uppercase style in the system. */
export function Eyebrow({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "text-xs font-medium uppercase leading-tight tracking-[0.09em] text-sand-dark",
        className
      )}
      {...props}
    />
  );
}

/**
 * §3.2 — PP Eiko Medium, display only, never below 28px, never uppercase,
 * zero tracking, always balanced. Sizes are the §3.2 clamps.
 */
export function Display({
  level = 2,
  size = "l",
  className,
  ...props
}: React.ComponentProps<"h2"> & { level?: 1 | 2 | 3; size?: "xl" | "l" | "m" }) {
  const Tag = `h${level}` as "h1" | "h2" | "h3";
  return (
    <Tag
      className={cn(
        "font-display font-medium",
        size === "xl" && "text-[2.75rem] leading-[1.05] lg:text-[4rem]",
        size === "l" && "text-[2.25rem] leading-[1.05] lg:text-[2.75rem]",
        size === "m" && "text-[1.75rem] leading-[1.1] lg:text-[2.5rem]",
        className
      )}
      {...props}
    />
  );
}

/** §3.3 — 19px lead paragraph, for hero subtitles and page intros. */
export function Lead({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("max-w-[42rem] text-[1.1875rem] leading-[1.55]", className)} {...props} />;
}

/**
 * §6 — an inline text link. `signal-deep` at 7.03:1 on paper, underlined always;
 * colour alone is never the signal. On an ink surface the parent sets `.on-ink`,
 * which switches the focus ring to `paper` (§7).
 */
export function TextLink({
  className,
  onInk,
  inline,
  to,
  ...props
}: React.ComponentProps<"a"> & { onInk?: boolean; inline?: boolean; to?: string }) {
  const cls = cn(
    // §6 — the underline is never removed; colour alone is never the signal.
    "text-[0.9375rem] font-medium underline [text-underline-offset:0.2em]",
    // §7 — a standalone link is a control and takes a 44px target. Links inside
    // running prose are exempt (WCAG 2.2 2.5.8 inline exception) and must not
    // grow, or they would break the leading of the paragraph they sit in.
    !inline && "inline-flex min-h-11 items-center",
    onInk ? "text-signature" : "text-primary",
    className
  );
  // `to` routes internally; `href` stays a plain anchor for tel:, external and hash links.
  return to ? <Link to={to} className={cls} {...props} /> : <a className={cls} {...props} />;
}
