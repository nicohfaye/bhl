import { Info, Car, TrainFront, CircleParking } from "lucide-react";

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
import { apningstider, klinikk, praktisk, veibeskrivelse } from "@/content/klinikk";
import type { Apningstid } from "@/content/klinikk";

/**
 * A schedule as a real table with a caption and scoped headers.
 * SPECS §4.2 — the three schedules do not align and must never be merged, so each
 * gets its own table rather than becoming columns of one.
 */
function Tidtabell({ tittel, rader, note }: { tittel: string; rader: readonly Apningstid[]; note?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <table className="w-full border-collapse text-left">
        <caption className="mb-3 text-left text-[1.125rem] font-medium leading-snug">
          {tittel}
        </caption>
        <tbody>
          {rader.map((r) => (
            <tr key={r.dager} className="border-b border-rule last:border-0">
              <th scope="row" className="py-3 pr-4 align-top font-normal text-moss">
                {r.dager}
              </th>
              <td className="tabular py-3 text-right align-top">{r.tider.join(" og ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {note && <p className="text-[0.8125rem] leading-[1.45] text-sand-dark">{note}</p>}
    </div>
  );
}

function Rute({
  icon: Icon,
  tittel,
  steg,
}: {
  icon: typeof Car;
  tittel: string;
  steg: readonly string[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Icon className="size-[1.25em] shrink-0 text-moss" strokeWidth={1.5} aria-hidden />
        <h2 className="text-[1.375rem] font-medium leading-tight">{tittel}</h2>
      </div>
      <ol className="flex flex-col gap-3">
        {steg.map((s, i) => (
          <li key={i} className="flex gap-3 text-[0.9375rem] leading-[1.55]">
            <span aria-hidden className="tabular shrink-0 text-sand-dark">
              {i + 1}.
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** SPECS §7.5 — phone, three distinct schedules, address, travel, parking. */
export function Kontakt() {
  useDocumentHead(
    "Kontakt og veibeskrivelse – Bærum Hudlegekontor",
    "Slependveien 48, 1341 Slependen. Telefon 67 83 50 00. Åpningstider, veibeskrivelse med bil og tog, og parkering ved Bærum Hudlegekontor."
  );

  return (
    <>
      <PageHeader
        eyebrow="Kontakt"
        title="Slik finner du oss"
        lead={`${klinikk.adresse.gate}, ${klinikk.adresse.postnr} ${klinikk.adresse.sted}. Kontoret ligger i underetasjen, 250 meter nord for Slependen stasjon.`}
      />

      {/* §7.5 — the warning appears at the top of this page and again in the
          arrival instructions. It is the clinic's most-repeated correction. */}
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

      <Section>
        <Wrap className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div className="flex flex-col items-start gap-3 lg:gap-6">
            <Eyebrow>Telefon</Eyebrow>
            <Display size="m" className="tabular">
              {klinikk.telefon.visning}
            </Display>
            <p className="max-w-[42rem]">
              Ring oss i telefontiden. Avbestilling kan også gjøres som melding via{" "}
              <TextLink inline href="https://www.helsenorge.no">
                Helsenorge
              </TextLink>
              , senest {klinikk.avbestillingsfrist} før timen.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button
                variant="signature"
                size="lg"
                render={<a href={`tel:${klinikk.telefon.tel}`} />}
              >
                <span className="tabular">Ring {klinikk.telefon.visning}</span>
              </Button>
            </div>
            <p className="text-[0.8125rem] leading-[1.45] text-sand-dark">
              Vi holder stengt for konsultasjon og lysbehandling på {apningstider.stengt}.
            </p>
          </div>

          {/* Three tables, never merged — SPECS §4.2. */}
          <div className="flex flex-col gap-8">
            <Tidtabell tittel="Telefontid" rader={apningstider.telefontid} />
            <Tidtabell
              tittel="Lysbehandling"
              rader={apningstider.lysbehandling}
              note={`Vi ber om at du om mulig unngår lunsjpausen, ${apningstider.lunsjpause}.`}
            />
          </div>
        </Wrap>
      </Section>

      <SectionFill className="bg-muted">
        <Wrap className="flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col items-start gap-3 lg:gap-6">
            <Eyebrow>Veibeskrivelse</Eyebrow>
            <Display size="m">Med bil eller tog</Display>
          </div>
          <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
            <Rute icon={Car} tittel="Med bil" steg={veibeskrivelse.bil} />
            <Rute icon={TrainFront} tittel="Med tog" steg={veibeskrivelse.tog} />
          </div>
        </Wrap>
      </SectionFill>

      <Section>
        <Wrap className="flex flex-col gap-6">
          <Rute icon={CircleParking} tittel="Parkering" steg={veibeskrivelse.parkering} />
          <p className="max-w-[42rem] text-[0.8125rem] leading-[1.45] text-sand-dark">
            {praktisk.parkering}
          </p>
        </Wrap>
      </Section>
    </>
  );
}
