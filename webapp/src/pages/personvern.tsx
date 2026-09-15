import { PageHeader, useDocumentHead } from "@/components/site/layout";
import { Section, TextLink, Wrap } from "@/components/site/primitives";
import { klinikk } from "@/content/klinikk";

/**
 * SPECS §9 requires this page; §5 lists it as route 7.
 *
 * ⚠️ PLACEHOLDER. This is a structural draft, not a legally reviewed
 * personvernerklæring. It must be written or approved by the clinic before launch
 * — SPECS §11 item 8. It deliberately claims no analytics and no data collection,
 * which is true of the site as built today; if analytics is ever added, this page
 * and a consent banner (ekomloven) must change together.
 */
export function Personvern() {
  useDocumentHead(
    "Personvern – Bærum Hudlegekontor",
    "Hvordan Bærum Hudlegekontor behandler personopplysninger på nettstedet."
  );

  return (
    <>
      <PageHeader
        eyebrow="Personvern"
        title="Personvern på dette nettstedet"
        lead="Denne siden gjelder kun nettstedet. Behandling av helseopplysninger skjer i pasientjournalen og via Helsenorge, ikke her."
      />

      <Section>
        <Wrap width="text" className="flex flex-col gap-6">
          <h2 className="text-[1.375rem] font-medium leading-tight">Vi samler ikke inn opplysninger</h2>
          <p>
            Nettstedet har ingen skjemaer, ingen innlogging og ingen analyseverktøy. Vi lagrer ingen
            informasjonskapsler som identifiserer deg, og vi mottar ingen opplysninger om deg når du
            besøker sidene.
          </p>

          <h2 className="text-[1.375rem] font-medium leading-tight">Send aldri helseopplysninger på e-post</h2>
          <p>
            Praktiske spørsmål kan stilles på telefon {klinikk.telefon.visning}. Spørsmål om
            helsen din, timen din eller behandlingen skal sendes som melding via{" "}
            <TextLink inline href="https://www.helsenorge.no">
              Helsenorge
            </TextLink>
            , som er en sikker kanal.
          </p>

          <h2 className="text-[1.375rem] font-medium leading-tight">Rettighetene dine</h2>
          <p>
            Du har rett til innsyn i egen pasientjournal. Henvendelser om dette rettes til kontoret på
            telefon {klinikk.telefon.visning}.
          </p>

          <h2 className="text-[1.375rem] font-medium leading-tight">Behandlingsansvarlig</h2>
          <p>
            {klinikk.navn}, {klinikk.adresse.gate}, {klinikk.adresse.postnr} {klinikk.adresse.sted}.
          </p>
        </Wrap>
      </Section>
    </>
  );
}
