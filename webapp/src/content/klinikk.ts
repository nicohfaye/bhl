/**
 * Content for Bærum Hudlegekontor.
 *
 * Every fact here traces to SPECS.md §6 (the content inventory extracted from the
 * current site). Items marked `// ⚠️ SPECS §11` are unconfirmed by the clinic and
 * block launch, not design — do not "correct" them without asking.
 *
 * This file is the seam the planned admin service will eventually replace for the
 * parts that change: `driftsmeldinger` and `apningstider`.
 */

export const klinikk = {
  navn: "Bærum Hudlegekontor",
  adresse: { gate: "Slependveien 48", postnr: "1341", sted: "Slependen" },
  telefon: { visning: "67 83 50 00", tel: "+4767835000" },
  /** Referral-only. There is no booking, and the site must never imply one — SPECS §4.1. */
  henvisningPakrevd: true,
  driftsavtale: "Helse Sør-Øst",
  /** SPECS §6.3 — stays on the site. Hiding it produces angry phone calls (§8). */
  ventetidUprioritert: "opptil 12 måneder",
  avbestillingsfrist: "48 timer",
} as const;

export type Apningstid = { dager: string; tider: string[] };

/**
 * Three schedules that do not align. SPECS §4.2: they must be presented as
 * distinct, never merged.
 *
 * ⚠️ SPECS §11 — the current site gives telefontid and konsultasjon identical
 * figures. Until the clinic confirms, we publish these as *telefontid* only,
 * which is the conservative reading.
 */
export const apningstider = {
  telefontid: [
    { dager: "man., ons. og tor.", tider: ["09:00–11:30", "16:30–18:30"] },
    { dager: "tir.", tider: ["09:00–11:30"] },
    { dager: "fre.", tider: ["09:00–12:00"] },
  ] satisfies Apningstid[],
  lysbehandling: [
    { dager: "man., ons. og tor.", tider: ["08:00–19:00"] },
    { dager: "tir.", tider: ["08:00–15:45"] },
    { dager: "fre.", tider: ["08:00–14:45"] },
  ] satisfies Apningstid[],
  /** Verbatim from the current site; patients are asked to avoid it if possible. */
  lunsjpause: "11:50–12:20, til 12:40 på tirsdager",
  stengt: "alle helligdager og offentlige høytidsdager",
} as const;

export type Behandling = {
  navn: string;
  /** What the clinic publishes today — SPECS §6.4, verbatim. */
  beskrivelse?: string;
  /**
   * What happens at the appointment. SPECS §6.4 asks for this ("➕ Each group needs
   * a short plain-language paragraph… Drafted by us, clinically reviewed").
   *
   * ⚠️ DRAFT — NOT CLINICALLY REVIEWED. Deliberately procedural: what happens in the
   * room and what to bring. No diagnostic claims, no statements about how effective
   * a treatment is, no advice on whether a patient should seek help. Those are the
   * clinic's to write, not ours.
   */
  vedTimen?: string;
  /** SPECS §6.3 — only hudkreft referrals and føflekkreft follow-up are prioritised. */
  prioritert?: boolean;
};

/**
 * The eight groups exactly as SPECS §6.4 publishes them, in that order.
 * Vortebehandling, seborrhoiske vorter/talgvorter and småkirurgi are folded into
 * "Andre hudsykdommer" as §6.4 directs.
 */
export const behandlinger: Behandling[] = [
  {
    navn: "Eksem",
    // ⚠️ SPECS §11 — the current site prints "UVB-TI01"; TL01 is near-certainly the typo fix.
    beskrivelse: "Utredning, allergitesting, behandling og lysbehandling (UVB-TL01)",
    vedTimen:
      "Legen undersøker huden og går gjennom sykehistorien din. Noen får henvisning videre til allergitesting eller lysbehandling, som utføres av helsesekretærene i egne timer. Ta med oversikt over medisiner og hudprodukter du bruker.",
  },
  {
    navn: "Leggsår",
    beskrivelse: "Sårstell og veiledning",
    vedTimen:
      "Såret vurderes og stelles, og du får veiledning om videre behandling hjemme. Behandlingen går ofte over flere timer hos helsesekretær.",
  },
  {
    navn: "Psoriasis",
    vedTimen:
      "Legen vurderer utbredelse og hvilken behandling som passer. Lysbehandling gis i egne timer hos helsesekretær, med egne åpningstider.",
  },
  {
    navn: "Hudkreft",
    // Modalities belong to basalcellecarcinom only — SPECS §6.4 nests them there.
    beskrivelse:
      "Basalcellecarcinom — kirurgi, fotodynamisk terapi og cryobehandling. Plateepitelcarcinom. Melanom",
    vedTimen:
      "Legen undersøker huden, ofte med dermatoskop. Ved behov tas en vevsprøve, og du får beskjed om svaret når det foreligger. Behandlingen avhenger av hva prøven viser.",
    prioritert: true,
  },
  {
    navn: "Tumores i hud",
    vedTimen: "Legen undersøker forandringen og vurderer om den skal fjernes eller følges videre.",
  },
  {
    navn: "Tumores i underhud / lipomer",
    vedTimen: "Legen kjenner på og vurderer kulen, og tar stilling til om den bør fjernes kirurgisk.",
  },
  {
    navn: "Føflekker",
    beskrivelse: "Undersøkelse og dermoskopi",
    vedTimen:
      "Føflekkene undersøkes med dermatoskop, et forstørrelsesinstrument. Enkelte føflekker fotograferes eller fjernes for prøve. Unngå å smøre huden med krem samme dag.",
  },
  {
    navn: "Andre hudsykdommer",
    beskrivelse:
      "Diagnostikk og småkirurgi. Vortebehandling og fjerning av seborrhoiske vorter/talgvorter",
    vedTimen:
      "Legen undersøker og vurderer hva som bør gjøres. Vortebehandling og fjerning av seborrhoiske vorter utføres ofte av helsesekretær, og har kortere ventetid enn øvrige henvisninger.",
  },
];

export type Hudlege = { navn: string; tittel: string; bakgrunn: string };

export const hudlegene: Hudlege[] = [
  {
    navn: "Ragnar S. Faye",
    tittel: "Spesialist i hudsykdommer",
    bakgrunn:
      "Doktorgrad om føflekkreft. Lang erfaring med utredning, behandling og småkirurgi. Medlem av Den norske legeforening.",
  },
  {
    navn: "Anne Marie Loven",
    tittel: "Hudspesialist",
    // ⚠️ SPECS §11 — her stated 09–14 window matches none of the §6.2 schedules.
    bakgrunn:
      "Spesialistutdanning fra Ullevål og Rikshospitalet. Tidligere overlege ved Hudavdelingen, Rikshospitalet, og senere ved Hudseksjonen på Volvat.",
  },
  {
    navn: "Olav Rogde Gramstad",
    tittel: "Hudspesialist, til stede fredager",
    bakgrunn:
      "Utdannet ved Hudavdelingen, Rikshospitalet. Avslutter en doktorgrad om hereditært angioødem.",
  },
];

export type Driftsmelding = { dato: string; datoVisning: string; tittel: string; tekst: string };

/**
 * The dated stream. This is the release valve that keeps the front page from
 * becoming a changelog (SPECS §5) — and the content the planned admin service
 * exists to let the clinic edit.
 *
 * Placeholder until the clinic supplies real notices.
 */
export const driftsmeldinger: Driftsmelding[] = [
  {
    dato: "2026-08-03",
    datoVisning: "3. august 2026",
    tittel: "Ordinære åpningstider etter sommerferien",
    tekst: "Kontoret følger ordinære åpningstider fra og med 3. august.",
  },
];

/** Practical content patients repeatedly get wrong — SPECS §7.1 makes this a hard requirement. */
export const praktisk = {
  varsel:
    "Vi ligger i underetasjen, vendt mot jernbanelinjen. Kontoret er ikke en del av Slependen legesenter.",
  tog: "250 meter nord for Slependen stasjon.",
  parkering: "Parkeringen er avgiftsbelagt. Pasienter til lysbehandling har 20 minutter gratis.",
} as const;

/* ────────────────────────────────────────────────────────────────────────────
   Content for the interior pages. Same rule as above: every fact traces to
   SPECS.md §6, and anything the clinic has not confirmed is marked ⚠️.
   ──────────────────────────────────────────────────────────────────────────── */

/** SPECS §7.3 — the referral path, the site's most important explanation. */
export const henvisningsSteg = [
  {
    tittel: "Få en henvisning",
    tekst:
      "Fastlegen din, eller en annen lege, sender henvisning til oss. Du kan ikke bestille time direkte.",
  },
  {
    tittel: "Vi vurderer henvisningen",
    tekst:
      "Henvisningen må være hos oss og være vurdert før en timeavtale settes opp. Vi prioriterer etter hvor alvorlig tilstanden er.",
  },
  {
    tittel: "Du får tilbud om time",
    tekst:
      "Du får beskjed når det er satt opp en time. Pasienter henvist ved mistanke om hudkreft og oppfølging etter føflekkreft prioriteres.",
  },
] as const;

/** SPECS §6.3. Stated plainly — hiding the wait produces angry phone calls (§8). */
export const ventetid = [
  { gruppe: "Prioriterte tilstander", tekst: "Mistanke om hudkreft og oppfølging etter føflekkreft settes opp først." },
  { gruppe: "Øvrige tilstander", tekst: "Ventetiden kan være opptil 12 måneder." },
  { gruppe: "Kortere ventetid", tekst: "Vi har fortsatt kapasitet for vortebehandling, lysbehandling og fjerning av seborrhoiske vorter og talgvorter." },
] as const;

/** SPECS §6.6 — verbatim from the current site. Patients get this wrong repeatedly. */
export const veibeskrivelse = {
  bil: [
    "Følg skilting fra E18 til Slependen, og ta av mot Tanum i første rundkjøring. Da er du i Slependveien.",
    "Innkjøring til parkeringsplassen er i rundkjøringen mellom Kiwi og bensinstasjonen (YX).",
  ],
  tog: [
    "Lokaltog Lillestrøm–Spikkestad og Lillestrøm–Asker går hvert kvarter. Kontoret ligger 250 meter nord for Slependen stasjon.",
    "Fra perrongen går du opp trappen, tar til høyre og så til høyre igjen ut på veien. Du passerer et hvitt og rødmalt, rundt tårn — den gamle kalkovnen.",
    "Kontoret ligger i første murbygning på høyre hånd. Gå inn og ned trappen til underetasjen — ikke inn i Slependen legesenter.",
  ],
  parkering: [
    "Gårdeier har innført parkeringsavgift. Pasienter til lysbehandling har 20 minutter gratis.",
    "Vi anbefaler appen Parkly eller EasyPark. Kamerafunksjon må være godkjent i appen for at betalingen skal skje automatisk.",
    "Uten app kan du betale på parkly.no innen 48 timer etter parkering. Da unngår du faktureringsgebyr.",
  ],
} as const;

export const helsesekretaerene = {
  navn: ["Cicilie Tomasson", "Stine Gulliksen", "Solgunn E. Andersen"],
  // ⚠️ SPECS §11 — six are described, only three are named.
  oppgaver: "allergitesting, lysbehandling, leggsårbehandling, vortebehandling og assistanse ved kirurgi",
  tekst:
    "Kontoret har seks helsesekretærer, tre på dagtid og tre på ettermiddagstid knyttet til lysbehandlingen.",
} as const;

export const historie =
  "Ved årsskiftet 2022/23 gikk hudspesialistene Joar Austad og Nils-Jørgen Mørk av med pensjon etter mange år ved Rikshospitalets hudavdeling og i deltidspraksis ved Sandvika Bad. Tilbudet fra Sandvika Bad ble fusjonert inn i Bærum Hudlegekontor.";

/** SPECS §7.3 — practical matters patients ask about. */
export const praktiskInfo = [
  {
    tittel: "Avbestilling",
    tekst:
      "Avbestilling gjøres på telefon 67 83 50 00 eller som melding via Helsenorge, senest 48 timer før timen. Ubenyttet eller for sent avbestilt time faktureres etter gjeldende satser.",
  },
  {
    tittel: "Hva det koster",
    tekst:
      "Kontoret har driftsavtale med trygdesystemet og Helse Sør-Øst. Du betaler vanlig egenandel, som hos andre spesialister med driftsavtale.",
  },
  {
    tittel: "Videokonsultasjon",
    tekst: "Vi tilbyr foreløpig ikke videokonsultasjon.",
  },
  {
    tittel: "Før du kommer",
    tekst:
      "Har du luftveisinfeksjon, må du holde deg hjemme. Vi ber alle om å rengjøre hendene ved ankomst.",
  },
] as const;
