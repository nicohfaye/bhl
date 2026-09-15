import { Info } from "lucide-react";

import lokale from "@/assets/BHL_lokale.jpeg";

import { Button } from "@/components/ui/button";
import { useDocumentHead } from "@/components/site/layout";
import { Badge } from "@/components/ui/badge";
import {
  Display,
  Eyebrow,
  Lead,
  Section,
  SectionFill,
  TextLink,
  Wrap,
} from "@/components/site/primitives";
import {
  apningstider,
  behandlinger,
  driftsmeldinger,
  hudlegene,
  klinikk,
  praktisk,
} from "@/content/klinikk";

/** A labelled grey block standing in for photography the clinic does not yet have. */
function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-rule text-center text-[0.8125rem] font-medium uppercase tracking-[0.04em] text-sand-dark ${className ?? ""}`}
    >
      {label}
    </div>
  );
}

/**
 * SPECS §7.1 item 1–3. The primary action is "Slik får du time", never "Bestill
 * time": the clinic is referral-only and the site must not imply otherwise (§4.1).
 */
function Hero() {
  return (
    <Section>
      <Wrap className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
        <div className="flex flex-col items-start gap-3 lg:gap-6">
          <Eyebrow>
            {klinikk.navn} · {klinikk.adresse.sted}
          </Eyebrow>
          <Display level={1} size="xl" className="max-w-[14ch]">
            Spesialist i hudsykdommer
          </Display>
          <Lead>
            Vi utreder og behandler hudsykdommer for pasienter som er henvist fra lege. Kontoret har
            driftsavtale med trygdesystemet og {klinikk.driftsavtale}.
          </Lead>

          <div className="mt-3 flex flex-wrap gap-3 lg:mt-6">
            <Button variant="signature" size="lg" render={<a href="/slik-far-du-time" />}>
              Slik får du time
            </Button>
            <Button variant="outline" size="lg" render={<a href={`tel:${klinikk.telefon.tel}`} />}>
              <span className="tabular">Ring {klinikk.telefon.visning}</span>
            </Button>
          </div>

          <p className="tabular max-w-[38rem] text-[0.9375rem] leading-[1.55]">
            Telefontid{" "}
            {apningstider.telefontid.map((t, i) => (
              <span key={t.dager}>
                {i > 0 && " · "}
                {t.dager} {t.tider.join(" og ")}
              </span>
            ))}
          </p>
          <p className="max-w-[38rem] text-[0.9375rem] leading-[1.55] text-sand-dark">
            Avbestilling senest {klinikk.avbestillingsfrist} før timen – på telefon, eller som
            melding via <TextLink inline href="https://www.helsenorge.no">Helsenorge</TextLink>.
          </p>
        </div>

        {/*
          The building at Slependen, with the old kalkovn on the left — the two
          landmarks the clinic's own directions tell patients to look for
          (SPECS §6.6, DESIGN.md §5). Above the fold, so eager + high priority.
          object-position trims the foreground car park and keeps both landmarks.
        */}
        <img
          src={lokale}
          width={1063}
          height={709}
          alt="Murbygningen ved Slependen stasjon der Bærum Hudlegekontor holder til, med den gamle kalkovnen til venstre."
          decoding="async"
          fetchPriority="high"
          className="aspect-[3/2] w-full rounded-[3rem] object-cover object-[center_38%] lg:aspect-[4/3] lg:rounded-[6rem]"
        />
      </Wrap>
    </Section>
  );
}

/**
 * SPECS §7.1 makes this a hard requirement on the front page — it is the clinic's
 * most-repeated correction. DESIGN.md §6: white fill, 4px radius (not the §4.4
 * surface radius, which would clamp into a stadium), 3px signal left border, icon
 * plus text, and an explicit bottom margin since it is not a section.
 */
function Varsel() {
  return (
    <Wrap className="mb-5 lg:mb-12">
      <div className="flex items-start gap-4 rounded border-l-[3px] border-signature bg-white p-6">
        <Info className="mt-0.5 size-[1.25em] shrink-0" strokeWidth={1.5} aria-hidden />
        <p>
          <strong className="font-medium">
            Vi ligger i underetasjen, vendt mot jernbanelinjen.
          </strong>{" "}
          Kontoret er ikke en del av Slependen legesenter.
        </p>
      </div>
    </Wrap>
  );
}

/**
 * SPECS §7.1 item 5 — third on the page, so operational changes are readable
 * without scrolling. DESIGN.md §6: full-bleed wash, the one tinted surface here.
 */
function Driftsmeldinger() {
  const siste = driftsmeldinger[0];
  if (!siste) return null;

  return (
    <SectionFill className="bg-wash">
      <Wrap className="flex flex-col items-start gap-3 lg:gap-6">
        <div className="flex flex-wrap items-baseline gap-3">
          <Eyebrow>Driftsmelding</Eyebrow>
          <time dateTime={siste.dato} className="tabular text-[0.8125rem] text-sand-dark">
            {siste.datoVisning}
          </time>
        </div>
        <h2 className="text-[1.375rem] font-medium leading-tight">{siste.tittel}</h2>
        <p className="max-w-[42rem]">{siste.tekst}</p>
        <TextLink to="/driftsmeldinger">Alle driftsmeldinger →</TextLink>
      </Wrap>
    </SectionFill>
  );
}

/**
 * SPECS §7.1 item 6. DESIGN.md §6 "The dark surface": the primary task takes the
 * page's ONE ink surface, so the row carries its own hierarchy. `.on-ink` switches
 * the focus ring to paper, where signal-deep is 1.70:1 and fails (§7).
 */
function Snarveier() {
  const kort = [
    {
      tittel: "Slik får du time",
      tekst: `Du trenger henvisning fra lege. Ventetiden er ${klinikk.ventetidUprioritert} for uprioriterte tilstander.`,
      lenke: "Les hvordan",
      href: "/slik-far-du-time",
      ink: true,
    },
    {
      tittel: "Åpningstider",
      tekst: "Se åpningstider for konsultasjon, telefontid og lysbehandling.",
      lenke: "Se alle tider",
      href: "/kontakt",
    },
    {
      tittel: "Veibeskrivelse og parkering",
      tekst: `${praktisk.tog} ${praktisk.parkering}`,
      lenke: "Slik finner du fram",
      href: "/kontakt",
    },
  ];

  return (
    <Section>
      <Wrap>
        <h2 className="sr-only">Snarveier</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {kort.map((k) => (
            <li
              key={k.tittel}
              className={`flex flex-col items-start gap-3 rounded-[1.5rem] p-6 md:rounded-[3rem] ${
                k.ink ? "on-ink bg-foreground" : "border border-rule bg-white"
              }`}
            >
              <h3
                className={`text-[1.375rem] font-medium leading-tight ${k.ink ? "text-background" : ""}`}
              >
                {k.tittel}
              </h3>
              <p
                className={`grow text-[0.9375rem] leading-[1.55] ${k.ink ? "text-sand-light" : "text-sand-dark"}`}
              >
                {k.tekst}
              </p>
              <TextLink to={k.href} onInk={k.ink}>
                {k.lenke} →
              </TextLink>
            </li>
          ))}
        </ul>
      </Wrap>
    </Section>
  );
}

/** SPECS §7.1 item 7 — who the clinic is, avtalespesialist status, the merger. */
function OmKontoret() {
  return (
    <SectionFill className="bg-muted">
      <Wrap className="flex flex-col items-start gap-3 lg:gap-6">
        <Eyebrow>Om kontoret</Eyebrow>
        <Display size="m" className="max-w-[20ch]">
          To hudleger på heltid og en vikar på fredager
        </Display>
        <p className="max-w-[42rem]">
          Bærum Hudlegekontor har to hudleger i full stilling, en vikar på fredager og seks
          helsesekretærer som utfører allergitesting, lysbehandling, leggsårbehandling,
          vortebehandling og assisterer ved kirurgi. Kontoret har driftsavtale med trygdesystemet og{" "}
          {klinikk.driftsavtale}, slik at du betaler vanlig egenandel. Tilbudet fra Sandvika Bad ble
          fusjonert inn i kontoret ved årsskiftet 2022/23.
        </p>
      </Wrap>
    </SectionFill>
  );
}

/**
 * SPECS §7.1 item 8 — the eight groups, linked into the Behandlinger page.
 * On phone the tiles carry the name and badge only and size to their content,
 * so no row stretches to a three-line label.
 */
function Behandlinger() {
  return (
    <Section>
      <Wrap className="flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col items-start gap-3 lg:gap-6">
          <Eyebrow>Behandlinger</Eyebrow>
          <Display size="m">Hva vi utreder og behandler</Display>
        </div>

        <ul className="flex flex-wrap gap-4 md:grid md:grid-cols-3 lg:grid-cols-4">
          {behandlinger.map((b) => (
            <li
              key={b.navn}
              className="flex max-w-full flex-col items-start gap-3 rounded-[1.5rem] border border-rule bg-white p-4 md:rounded-[3rem] md:p-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-[1.125rem] font-medium leading-snug">{b.navn}</h3>
                {b.prioritert && <Badge variant="signature">Prioritert</Badge>}
              </div>
              {b.beskrivelse && (
                <p className="hidden text-[0.8125rem] leading-[1.5] text-sand-dark md:block">
                  {b.beskrivelse}
                </p>
              )}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-[42rem] text-[0.8125rem] leading-[1.45] text-sand-dark">
            Pasienter henvist ved mistanke om hudkreft og oppfølging etter føflekkreft prioriteres.
          </p>
          <TextLink to="/behandlinger" className="whitespace-nowrap">
            Alle behandlinger →
          </TextLink>
        </div>
      </Wrap>
    </Section>
  );
}

/** SPECS §7.1 item 9 — the doctors, linked into the Hudlegene page. */
function Hudlegene() {
  return (
    <SectionFill className="bg-muted">
      <Wrap className="flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col items-start gap-3 lg:gap-6">
          <Eyebrow>Hudlegene</Eyebrow>
          <Display size="m">Hvem du møter</Display>
          <TextLink to="/hudlegene">Mer om hudlegene →</TextLink>
        </div>

        <ul className="grid gap-8 md:grid-cols-3">
          {hudlegene.map((l) => (
            <li key={l.navn} className="flex flex-col items-start gap-4">
              <Placeholder
                label="Portrett"
                className="h-64 w-full rounded-[1.5rem] md:h-[17.5rem] md:rounded-[3rem]"
              />
              <h3 className="text-[1.375rem] font-medium leading-tight">{l.navn}</h3>
              <p className="text-[0.9375rem] leading-[1.55] text-sand-dark">
                <span className="font-medium text-foreground">{l.tittel}.</span> {l.bakgrunn}
              </p>
            </li>
          ))}
        </ul>
      </Wrap>
    </SectionFill>
  );
}

export function Forside() {
  useDocumentHead(
    "Bærum Hudlegekontor – hudlege på Slependen i Bærum",
    "Spesialist i hudsykdommer på Slependen i Bærum. Vi utreder og behandler eksem, psoriasis, hudkreft og føflekker for pasienter henvist fra lege."
  );

  return (
    <>
      <Hero />
      <Varsel />
      <Driftsmeldinger />
      <Snarveier />
      <OmKontoret />
      <Behandlinger />
      <Hudlegene />
    </>
  );
}
