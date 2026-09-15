import { Badge } from "@/components/ui/badge";
import { PageHeader, useDocumentHead } from "@/components/site/layout";
import { Eyebrow, Section, SectionFill, TextLink, Wrap } from "@/components/site/primitives";
import { behandlinger, klinikk } from "@/content/klinikk";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/**
 * SPECS §7.2 — the eight groups from §6.4, in order, each anchored.
 *
 * The skin-cancer content states the priority rule plainly and never implies
 * self-referral: prioritisation happens when a *doctor* refers, not when a patient
 * decides they are urgent.
 */
export function Behandlinger() {
  useDocumentHead(
    "Behandlinger – Bærum Hudlegekontor",
    "Eksem, psoriasis, hudkreft, føflekker, leggsår og lysbehandling. Bærum Hudlegekontor utreder og behandler hudsykdommer etter henvisning fra lege."
  );

  return (
    <>
      <PageHeader
        eyebrow="Behandlinger"
        title="Hva vi utreder og behandler"
        lead="Kontoret tar imot pasienter etter henvisning fra lege. Under finner du gruppene vi utreder og behandler, og hva en time hos oss innebærer."
      />

      <Section>
        <Wrap className="grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
          {/* Sticky section nav on desktop — §7.2. Hidden below lg, where the
              page is short enough to scroll and a duplicate list is noise. */}
          <nav aria-label="Behandlinger" className="hidden lg:block">
            <ul className="sticky top-28 flex flex-col gap-1 border-l border-rule">
              {behandlinger.map((b) => (
                <li key={b.navn}>
                  <a
                    href={`#${slug(b.navn)}`}
                    className="-ml-px flex min-h-11 items-center border-l-2 border-transparent pl-4 text-[0.9375rem] hover:border-signature hover:text-primary"
                  >
                    {b.navn}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col">
            {behandlinger.map((b) => (
              <section
                key={b.navn}
                id={slug(b.navn)}
                className="flex scroll-mt-28 flex-col gap-3 border-b border-rule py-8 first:pt-0 last:border-0 lg:py-10"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-[1.75rem] font-medium leading-tight lg:text-[2rem]">
                    {b.navn}
                  </h2>
                  {b.prioritert && <Badge variant="signature">Prioritert</Badge>}
                </div>
                {b.beskrivelse && (
                  <p className="max-w-[42rem] font-medium">{b.beskrivelse}</p>
                )}
                {b.vedTimen && <p className="max-w-[42rem]">{b.vedTimen}</p>}
                {b.prioritert && (
                  <p className="max-w-[42rem] text-[0.9375rem] leading-[1.55] text-sand-dark">
                    Pasienter som henvises ved mistanke om hudkreft, og pasienter til oppfølging etter
                    føflekkreft, settes opp før øvrige henvisninger. Prioriteringen gjøres ut fra
                    henvisningen fra legen din.
                  </p>
                )}
              </section>
            ))}
          </div>
        </Wrap>
      </Section>

      <SectionFill className="bg-wash">
        <Wrap className="flex flex-col items-start gap-3 lg:gap-6">
          <Eyebrow>Neste steg</Eyebrow>
          <h2 className="font-display text-[1.75rem] font-medium leading-tight lg:text-[2.5rem]">
            Du trenger henvisning fra lege
          </h2>
          <p className="max-w-[42rem]">
            Ventetiden er {klinikk.ventetidUprioritert} for uprioriterte tilstander. Vortebehandling,
            lysbehandling og fjerning av seborrhoiske vorter og talgvorter har kortere ventetid.
          </p>
          <TextLink to="/slik-far-du-time">Slik får du time →</TextLink>
        </Wrap>
      </SectionFill>
    </>
  );
}
