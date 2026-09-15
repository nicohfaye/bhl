import { PageHeader, useDocumentHead } from "@/components/site/layout";
import { Display, Eyebrow, Section, SectionFill, Wrap } from "@/components/site/primitives";
import { helsesekretaerene, historie, hudlegene } from "@/content/klinikk";

/** SPECS §7.4 — doctors with credentials, the helsesekretærer, and the clinic history. */
export function Hudlegene() {
  useDocumentHead(
    "Hudlegene – Bærum Hudlegekontor",
    "Hudlegene ved Bærum Hudlegekontor: Ragnar S. Faye, Anne Marie Loven og Olav Rogde Gramstad, alle spesialister i hudsykdommer."
  );

  return (
    <>
      <PageHeader
        eyebrow="Hudlegene"
        title="Hvem du møter"
        lead="Kontoret har to hudleger i full stilling og en vikar på fredager, i tillegg til seks helsesekretærer."
      />

      <Section>
        <Wrap>
          <ul className="grid gap-10 md:grid-cols-3 lg:gap-12">
            {hudlegene.map((l) => (
              <li key={l.navn} className="flex flex-col items-start gap-4">
                {/* Placeholder until the commissioned portraits exist — SPECS §11.1 */}
                <div className="flex h-64 w-full items-center justify-center rounded-[1.5rem] bg-rule text-[0.8125rem] font-medium uppercase tracking-[0.04em] text-sand-dark md:h-[19rem] md:rounded-[3rem]">
                  Portrett
                </div>
                <h2 className="text-[1.375rem] font-medium leading-tight">{l.navn}</h2>
                <p className="text-[0.9375rem] leading-[1.55] text-sand-dark">
                  <span className="font-medium text-foreground">{l.tittel}.</span> {l.bakgrunn}
                </p>
              </li>
            ))}
          </ul>
        </Wrap>
      </Section>

      <SectionFill className="bg-muted">
        <Wrap className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col items-start gap-3 lg:gap-6">
            <Eyebrow>Helsesekretærene</Eyebrow>
            <Display size="m" className="max-w-[18ch]">
              De du møter i resepsjonen
            </Display>
          </div>
          <div className="flex flex-col gap-4">
            <p>{helsesekretaerene.tekst}</p>
            <p>De utfører {helsesekretaerene.oppgaver}.</p>
            <p className="text-[0.9375rem] leading-[1.55] text-sand-dark">
              {helsesekretaerene.navn.join(", ")} har samlet lang og variert erfaring.
            </p>
          </div>
        </Wrap>
      </SectionFill>

      <Section>
        <Wrap className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col items-start gap-3 lg:gap-6">
            <Eyebrow>Historikk</Eyebrow>
            <Display size="m" className="max-w-[18ch]">
              Sandvika Bad ble en del av kontoret
            </Display>
          </div>
          <p className="max-w-[42rem]">{historie}</p>
        </Wrap>
      </Section>
    </>
  );
}
