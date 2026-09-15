import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Wrap } from "@/components/site/primitives";
import { klinikk } from "@/content/klinikk";

export const NAV = [
  { label: "Forside", href: "/" },
  { label: "Behandlinger", href: "/behandlinger" },
  { label: "Slik får du time", href: "/slik-far-du-time" },
  { label: "Hudlegene", href: "/hudlegene" },
  { label: "Kontakt", href: "/kontakt" },
];

/**
 * DESIGN.md §6 — sticky, white, 1px rule bottom border, no shadow.
 *
 * The header does NOT carry the phone number; that decision and its tradeoff are
 * recorded in §6. The wordmark is PP Eiko and is the one exemption from the 28px
 * display floor (§3.1) — a logotype is read as a mark, not a sentence.
 *
 * Nav collapses below `lg`, not `md`: measured, the five items plus the wordmark
 * need 695px against the 704px available at 768 (§6).
 *
 * The active item carries font-weight 600 as well as the signal underline, because
 * that underline is 1.66:1 on white and cannot be the only signal of state.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the sheet on navigation, so a tap does not leave the menu covering the page.
  useEffect(() => setOpen(false), [pathname]);

  const itemCls = ({ isActive }: { isActive: boolean }) =>
    cn(
      "inline-flex min-h-11 items-center pb-1 text-[0.9375rem] font-medium",
      isActive && "border-b-2 border-signature font-semibold"
    );

  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-white">
      <Wrap className="flex min-h-[4.5rem] items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex min-h-11 min-w-0 items-center font-display text-[1.125rem] font-medium leading-tight lg:text-[1.3125rem]"
        >
          {klinikk.navn}
        </Link>

        <nav aria-label="Hovedmeny">
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <NavLink to={item.href} end={item.href === "/"} className={itemCls}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label={open ? "Lukk meny" : "Meny"}
            aria-expanded={open}
            aria-controls="hovedmeny-panel"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center lg:hidden"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </nav>
      </Wrap>

      {open && (
        <div id="hovedmeny-panel" className="border-t border-rule bg-white lg:hidden">
          <Wrap>
            <ul className="flex flex-col py-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    end={item.href === "/"}
                    className={({ isActive }) =>
                      cn("flex min-h-12 items-center text-[1.0625rem]", isActive && "font-semibold")
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Wrap>
        </div>
      )}
    </header>
  );
}
