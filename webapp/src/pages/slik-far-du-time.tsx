import { Button } from "@/components/ui/button";
import { PageHeader, useDocumentHead } from "@/components/site/layout";
import {
  Display,
  Eyebrow,
  Section,
  SectionFill,
  TextLink,
  Wrap,
} from "@/components/site/primitives";
import { henvisningsSteg, klinikk, praktiskInfo, ventetid } from "@/content/klinikk";

/**
 * SPECS §7.3 — the most important page on the site.
 *
 * The clinic is referral-only, so this page carries the job a booking flow would
 * carry elsewhere. It is deliberately linear and numbered, and it never implies
 * that a patient can refer themselves or book direct (§4.1).
 */
export function SlikFarDuTime() {
  useDocumentHead(
    "Slik får du time – Bærum Hudlegekontor",
    "Bærum Hudlegekontor tar imot pasienter etter henvisning fra lege. Slik fungerer henvisning, prioritering, ventetid og avbestilling."
  );

  return (
    <>
      <PageHeader
        eyebrow="Slik får du time"
        title="Du trenger henvisning fra lege"
        lead="Bærum Hudlegekontor er en avtalespesialist. Vi tar ikke imot timebestilling direkte — det er legen din som henviser deg til oss."
      />

      {/* The referral path, numbered. The ink numerals are the one place signal
          appears on this page as type — 7.51:1 on ink (DESIGN.md §2.5). */}
      <Section>
        <Wrap width="page">
          <ol className="flex flex-col gap-8 lg:gap-12">
            {henvisningsSteg.map((steg, i) => (
              <li key={steg.tittel} className="flex gap-5 lg:gap-8">
                <span
                  aria-hidden
                  className="font-display tabular flex size-14 shrink-0 items-center justify-center rounded-full bg-foreground text-[1.75rem] text-background"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-2 pt-1.5">
                  <h2 className="text-[1.375rem] font-medium leading-tight">{steg.tittel}</h2>
                  <p className="max-w-[42rem]">{steg.tekst}</p>
                </div>
              </li>
            ))}
          </ol>
        </Wrap>
      </Section>

      {/* SPECS §8 — the 12-month wait stays on the site. Hiding it produces
          angry phone calls. */}
      <SectionFill className="bg-muted">
        <Wrap className="flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col items-start gap-3 lg:gap-6">
            <Eyebrow>Ventetid</Eyebrow>
            <Display size="m">Hvor lenge må du vente</Display>
          </div>
          <dl className="grid gap-6 md:grid-cols-3">
            {ventetid.map((v) => (
              <div
                key={v.gruppe}
                className="flex flex-col gap-2 border-t border-rule pt-5"
              >
                <dt className="text-[1.125rem] font-medium leading-snug">{v.gruppe}</dt>
                <dd className="text-[0.9375rem] leading-[1.55] text-sand-dark">{v.tekst}</dd>
              </div>
            ))}
          </dl>
        </Wrap>
      </SectionFill>

      <Section>
        <Wrap className="flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col items-start gap-3 lg:gap-6">
            <Eyebrow>Praktisk</Eyebrow>
            <Display size="m">Avbestilling, kostnad og forberedelse</Display>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {praktiskInfo.map((p) => (
              <div
                key={p.tittel}
                className="flex flex-col gap-3 rounded-[1.5rem] border border-rule bg-white p-6 md:rounded-[3rem]"
              >
                <h2 className="text-[1.375rem] font-medium leading-tight">{p.tittel}</h2>
                <p className="text-[0.9375rem] leading-[1.55] text-sand-dark">{p.tekst}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </Section>

      {/* No booking CTA anywhere — the only actions are the phone and Helsenorge. */}
      <SectionFill className="bg-wash">
        <Wrap className="flex flex-col items-start gap-3 lg:gap-6">
          <Eyebrow>Kontakt</Eyebrow>
          <Display size="m" className="max-w-[20ch]">
            Spørsmål om timen din?
          </Display>
          <p className="max-w-[42rem]">
            Ring oss i telefontiden, eller send melding via{" "}
            <TextLink inline href="https://www.helsenorge.no">
              Helsenorge
            </TextLink>
            . Avbestilling må skje senest {klinikk.avbestillingsfrist} før timen.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 lg:mt-6">
            <Button variant="signature" size="lg" render={<a href={`tel:${klinikk.telefon.tel}`} />}>
              <span className="tabular">Ring {klinikk.telefon.visning}</span>
            </Button>
            <Button variant="outline" size="lg" render={<a href="/kontakt" />}>
              Åpningstider og veibeskrivelse
            </Button>
          </div>
        </Wrap>
      </SectionFill>
    </>
  );
}
