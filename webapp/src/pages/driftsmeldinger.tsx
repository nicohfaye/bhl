import { PageHeader, useDocumentHead } from "@/components/site/layout";
import { Eyebrow, Section, Wrap } from "@/components/site/primitives";
import { apningstider, driftsmeldinger } from "@/content/klinikk";

/**
 * SPECS §7.6 — the dated stream, reverse-chronological.
 *
 * This page is the release valve: every dated notice lives here rather than on the
 * front page, which is what stops the site rotting the way the old one did (§1).
 * It is also the content the planned admin service exists to let the clinic edit.
 */
export function Driftsmeldinger() {
  useDocumentHead(
    "Driftsmeldinger – Bærum Hudlegekontor",
    "Aktuelle driftsmeldinger fra Bærum Hudlegekontor: åpningstider, stengte dager og endringer i tilbudet."
  );

  const sortert = [...driftsmeldinger].sort((a, b) => b.dato.localeCompare(a.dato));

  return (
    <>
      <PageHeader
        eyebrow="Driftsmeldinger"
        title="Aktuelt fra kontoret"
        lead={`Endringer i åpningstider, stengte dager og annen praktisk informasjon. Vi holder alltid stengt på ${apningstider.stengt}.`}
      />

      <Section>
        <Wrap width="page">
          {sortert.length === 0 ? (
            <p className="text-sand-dark">Ingen driftsmeldinger for tiden.</p>
          ) : (
            <ol className="flex flex-col">
              {sortert.map((m) => (
                <li
                  key={m.dato + m.tittel}
                  className="flex flex-col gap-3 border-b border-rule py-8 first:pt-0 last:border-0 lg:py-10"
                >
                  <div className="flex flex-wrap items-baseline gap-3">
                    <Eyebrow>Driftsmelding</Eyebrow>
                    <time dateTime={m.dato} className="tabular text-[0.8125rem] text-sand-dark">
                      {m.datoVisning}
                    </time>
                  </div>
                  <h2 className="text-[1.375rem] font-medium leading-tight">{m.tittel}</h2>
                  <p className="max-w-[42rem]">{m.tekst}</p>
                </li>
              ))}
            </ol>
          )}
        </Wrap>
      </Section>
    </>
  );
}
