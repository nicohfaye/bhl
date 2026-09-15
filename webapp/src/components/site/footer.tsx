import { Link } from "react-router-dom";

import { Eyebrow, TextLink, Wrap } from "@/components/site/primitives";
import { apningstider, klinikk } from "@/content/klinikk";

const SIDER = [
  ["Behandlinger", "/behandlinger"],
  ["Slik får du time", "/slik-far-du-time"],
  ["Hudlegene", "/hudlegene"],
  ["Kontakt", "/kontakt"],
  ["Driftsmeldinger", "/driftsmeldinger"],
  ["Personvern", "/personvern"],
] as const;

/**
 * SPECS §7.1 item 10 — address, phone, hours, map link, personvern.
 *
 * `ink` fill with `paper` text at 11.93:1. `.on-ink` switches the focus ring to
 * paper, since `signal-deep` is 1.70:1 here and fails 1.4.11 (DESIGN.md §7).
 * Column headings use `sand-light` (7.41:1), not `signal` — four signal marks in
 * one viewport would break §2.3.
 */
export function SiteFooter() {
  return (
    <footer className="on-ink bg-foreground py-16 text-background lg:py-24">
      <Wrap className="flex flex-col gap-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <Eyebrow className="text-sand-light">Kontakt</Eyebrow>
            <p className="text-[0.9375rem] leading-[1.55]">
              {klinikk.adresse.gate}
              <br />
              {klinikk.adresse.postnr} {klinikk.adresse.sted}
              <br />
              <a href={`tel:${klinikk.telefon.tel}`} className="tabular underline [text-underline-offset:0.2em]">
                {klinikk.telefon.visning}
              </a>
              <br />
              <TextLink inline onInk className="text-sand-light" to="/kontakt">
                Kart og veibeskrivelse
              </TextLink>
            </p>
          </div>

          {/* Three schedules, never merged — SPECS §4.2. Konsultasjon is omitted
              deliberately: §6.2 flags its hours as unconfirmed (§11). */}
          <div className="flex flex-col gap-3">
            <Eyebrow className="text-sand-light">Telefontid</Eyebrow>
            <p className="tabular text-[0.9375rem] leading-[1.55]">
              {apningstider.telefontid.map((t) => (
                <span key={t.dager} className="block">
                  {t.dager} {t.tider.join(" og ")}
                </span>
              ))}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Eyebrow className="text-sand-light">Lysbehandling</Eyebrow>
            <p className="tabular text-[0.9375rem] leading-[1.55]">
              {apningstider.lysbehandling.map((t) => (
                <span key={t.dager} className="block">
                  {t.dager} {t.tider.join(" og ")}
                </span>
              ))}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Eyebrow className="text-sand-light">Sider</Eyebrow>
            <ul className="flex flex-col gap-1 text-[0.9375rem] leading-[1.55]">
              {SIDER.map(([label, href]) => (
                <li key={href}>
                  <Link to={href} className="inline-flex min-h-9 items-center hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-[0.8125rem] leading-[1.45] tracking-[0.01em] text-sand-warm">
          {klinikk.navn} · Pasienter mottas etter henvisning fra lege
        </p>
      </Wrap>
    </footer>
  );
}
