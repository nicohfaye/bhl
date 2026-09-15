# Website spec — Bærum Hudlegekontor

Status: draft 1 · 2026-09-14
Scope of this document: what the site must contain and do. Visual system lives in [DESIGN.md](DESIGN.md).

Document language is English; all **site content is Norwegian bokmål**. Norwegian terms are kept
verbatim where they are the clinic's own wording (`henvisning`, `lysbehandling`, `driftsavtale`).

---

## 1. Purpose

Replace the current Google Sites site at <https://www.hudlegen.com/> with a designed, responsive,
accessible site that presents Bærum Hudlegekontor as a calm and trustworthy specialist practice.

The redesign is not only cosmetic. The present site fails in three structural ways:

1. **The front page is a changelog.** It opens with a letter to patients carrying announcements dated
   back to årsskiftet 22/23. Evergreen information and time-bound notices are interleaved, so the page
   rots as soon as nobody updates it.
2. **The primary task is buried.** The single thing most visitors need — *how do I get an appointment
   here* — is scattered across three pages and stated only in passing.
3. **Recurring confusions are not designed for.** "Not Slependen legesenter", the paid parking, and
   the three different weekly schedules are all clearly things patients get wrong repeatedly, and all
   are buried in prose.

## 2. Background — what exists today

| | |
|---|---|
| Platform | Google Sites (`sites_2026`), Google Sans / Roboto / Lato |
| Domain | hudlegen.com |
| Pages | `/hovedside`, `/behandlinger`, `/kontakt-oss`, `/veibeskrivelse` |
| Language | Norwegian bokmål only |
| Last content update | "Oppdatert 060926" on every page |
| Booking | None. Phone + Helsenorge messaging |
| Analytics/cookies | Google cookie banner (platform-imposed) |

Content was extracted from all four pages on 2026-09-14 and is inventoried in §6.

## 3. Audience and primary tasks

Visitors are almost entirely **patients who already have, or are seeking, a referral**, plus a smaller
group of **referring GPs (fastleger)**. Nobody arrives to browse.

Ranked by frequency, a visitor is here to:

1. Find out **how to get an appointment** — and learn that a `henvisning` from a doctor is required
2. Find the **phone number and when the phone is answered** (three different windows)
3. **Cancel or move an appointment** (48-hour rule, Helsenorge)
4. Work out **where the clinic is and where to park** — including that it is *not* Slependen legesenter
5. Check **opening hours for lysbehandling**, which run on a different schedule from consultations
6. Understand **what is treated here** and roughly **how long the wait is**
7. See **who the doctors are** and confirm their credentials

The design must make tasks 1–4 reachable without scrolling past a wall of prose.

## 4. Constraints

### 4.1 Clinical and regulatory

- **Referral-only.** `Pasienter mottas etter henvisning fra lege.` There is no self-booking and the
  site must never imply one. No "Bestill time" button anywhere.
- **Avtalespesialist.** `Kontoret har driftsavtale med trygdesystemet/Helse Sør-Øst.` Patient-facing
  copy should make the practical consequence clear (ordinary egenandel, referral required).
- **No health data over the web.** No form on this site may collect symptom, diagnosis or image data.
  Helsenorge remains the channel for anything clinical. Any future contact form must be restricted to
  practical matters and reviewed for GDPR/pasientjournalloven before it ships.
- **Universal design is a legal requirement.** Norwegian public-facing sites fall under *forskrift om
  universell utforming av IKT*; target **WCAG 2.1 AA**. This constrains the palette (see DESIGN.md)
  and rules out colour-only signalling.
- **No medical advice.** The site describes what the clinic treats. It does not triage, diagnose, or
  tell a visitor whether their condition is urgent.

### 4.2 Operational

- Content is maintained by clinic staff who are not web people. Anything that needs frequent editing
  (hours, notices, wait times) must live in an obvious, isolated place.
- Three separate weekly schedules exist — telefontid, konsultasjon, lysbehandling — and they do not
  align. They must be presented as distinct, not merged.

### 4.3 Technical

- Existing scaffold: Vite 7, React 19, TypeScript, Tailwind v4, shadcn on `@base-ui/react`, Docker dev.
- **Rendering strategy: decided.** Stay on the existing stack — Vite, React, TypeScript, Tailwind v4,
  shadcn on `@base-ui/react`. No framework change, no CMS vendor.
- **Content editing: a small authenticated backend service, later.** Driftsmeldinger and opening hours
  are the content that changes; rather than a CMS or a developer-in-the-loop, the plan is an admin panel
  behind auth, added after the site ships. Until then content lives as typed data in the repo.
- Components are authored **pre-render-safe** (no browser-only APIs at module scope, no layout that
  depends on `window` at first paint) so static pre-rendering can be added without rewriting them. See
  §11.
- PP Eiko Medium is licensed for design work only at present. A Pangram Pangram commercial webfont
  licence is required before launch. The font file is kept out of version control until then.

## 5. Information architecture

Seven pages. The current four do not survive contact with the content.

| # | Route | Title | Purpose |
|---|---|---|---|
| 1 | `/` | Forside | Orient, and route to the four primary tasks |
| 2 | `/behandlinger` | Behandlinger | What the clinic treats |
| 3 | `/slik-far-du-time` | Slik får du time | The referral path, priority, wait, cancellation |
| 4 | `/hudlegene` | Hudlegene | Doctors and staff, credentials |
| 5 | `/kontakt` | Kontakt og veibeskrivelse | Phone, hours, address, travel, parking |
| 6 | `/driftsmeldinger` | Driftsmeldinger | Dated notices — holidays, closures, changes |
| 7 | `/personvern` | Personvernerklæring | Required by §9; linked from the footer |

**Why page 6 exists:** it is the release valve. Every dated announcement currently living on the front
page moves here, with the front page surfacing only the most recent one or two. This is what stops the
new site rotting the way the old one did.

Navigation: Forside · Behandlinger · Slik får du time · Hudlegene · Kontakt. Driftsmeldinger and
Personvern are reached from the front page and the footer, not the main nav.

**The header does not carry the phone number** — see DESIGN.md §6 for the decision and its tradeoff.
The number lives in the Forside hero and on Kontakt.

## 6. Content inventory

Extracted from the live site 2026-09-14. **Confidence markers:** ✅ verified verbatim · ⚠️ contradictory
or garbled in source, needs clinic confirmation · ➕ proposed new content not on the current site.

### 6.1 Identity and contact

| Field | Value | |
|---|---|---|
| Name | Bærum Hudlegekontor | ✅ |
| Address | Slependveien 48, 1341 Slependen | ✅ |
| Phone | 67835000 | ✅ |
| Former phone | 67565750 (Sandvika Bad) — discontinued | ✅ |
| Email | none published | ✅ |
| Digital channel | Helsenorge (melding) | ✅ |
| Location detail | Underetasjen, facing the railway line — **not** Slependen legesenter | ✅ |

### 6.2 Opening hours

**Consultation / telefontid** — stated "from 03.08.26":

| Day | Hours |
|---|---|
| Mandag, onsdag, torsdag | 09:00–11:30 and 16:30–18:30 |
| Tirsdag | 09:00–11:30 |
| Fredag | 09:00–12:00 |

⚠️ The current site uses these same figures for *both* telefontid and konsultasjon, and the
`/kontakt-oss` table additionally contains two unlabelled rows (`08:00-16:00`, `08:30-13:00`) that
belong to no visible heading. Whether telefontid and konsultasjon genuinely share hours must be
confirmed with the clinic before this is published.

**Lysbehandling:**

| Day | Hours |
|---|---|
| Mandag | 08:00–19:00 |
| Tirsdag | 08:00–15:45 |
| Onsdag | 08:00–19:00 |
| Torsdag | 08:00–19:00 |
| Fredag | 08:00–14:45 |

- Lunsjpause 11:50–12:20 (until 12:40 on Tuesdays) — patients asked to avoid if possible ✅
- ⚠️ Prose elsewhere says evening lysbehandling is "mandag, onsdag og torsdag mellom kl 16.00 og kl
  19.00". This does **not** conflict with the table on which days run late — the table already stops
  Tuesday at 15:45, matching the prose. The open question is only the **16:00 start** the prose gives
  against the continuous 08:00–19:00 the table implies. Needs confirmation.
- Closed on all `helligdager og offentlige høytidsdager` ✅

### 6.3 Getting an appointment

- Referral required: `Pasienter mottas etter henvisning fra lege.` ✅
- `Henvisningen må være oss i hende og vurderes før timeavtale settes opp.` ✅
- Wait time: `opptil 12 mnd` for uprioriterte tilstander ✅
- **Prioritised:** patients referred under suspicion of hudkreft, and follow-up after føflekkreft ✅
- **Shorter wait / capacity available:** vortebehandling, lysbehandling, fjerning av seborrhoiske
  vorter/talgvorter ✅
- Cancellation: phone 67835000 or Helsenorge melding, **at least 48 hours** before ✅
- `Ubenyttet / for sent avbestilt time faktureres etter gjeldende satser.` ✅
- Some kontroller must now be done with/via the fastlege ✅
- Video consultation (Confrere) **not currently offered** ✅
- ⚠️ Cost / egenandel is never stated on the current site. Recommend adding — it is a common question
  for an avtalespesialist. Needs clinic input.

### 6.4 Treatments

Taxonomy exactly as published:

- **Eksem** — Utredning · Allergitesting · Behandling · Lysbehandling (UVB‑TL01)
  ⚠️ printed as "UVB-TI01" on the current site; near-certainly a typo for TL01. Confirm.
- **Leggsår** — Sårstell · Veiledning
- **Psoriasis**
- **Hudkreft** — Basalcellecarcinom (Kirurgi · Fotodynamisk terapi (PDT) · Cryobehandling) ·
  Plateepitelcarcinom · Melanom
- **Tumores i hud**
- **Tumores i underhud / lipomer**
- **Føflekker** — Undersøkelse · Dermoskopi
- **Andre hudsykdommer** — Diagnostikk

Mentioned elsewhere but absent from the taxonomy, and to be folded in: **vortebehandling**,
**fjerning av seborrhoiske vorter/talgvorter**, **småkirurgi**.

➕ Each group needs a short plain-language paragraph — what the condition is, what happens at an
appointment, what to bring. None of this exists today. Drafted by us, clinically reviewed.

### 6.5 People

| Name | Role | Detail |
|---|---|---|
| Ragnar S. Faye | Hudlege, spesialist i hudsykdommer | Medlem av Den norske legeforening. Long experience in utredning, behandling og småkirurgi. Doktorgrad on føflekk-kreft |
| Anne Marie Loven | Hudspesialist, full time since 01.01.23 | Spesialistutdanning Ullevål + Rikshospitalet. Tidl. overlege, Hudavdelingen Rikshospitalet; senere Hudseksjonen, Volvat Majorstuen. Consultations weekdays 09–14 except Wednesdays ⚠️ — this window matches none of the §6.2 konsultasjon hours |
| Olav Rogde Gramstad | Hudspesialist, vikar Fridays since 20.01.23 | Utdannet ved Hudavdelingen, Rikshospitalet. Completing a doctorate on hereditært angioødem |
| Cicilie Tomasson | Helsesekretær (dagtid) | |
| Stine Gulliksen | Helsesekretær (dagtid) | |
| Solgunn E. Andersen | Helsesekretær (dagtid) | |
| *three unnamed* | Helsesekretær (ettermiddag, lysbehandling) | ⚠️ Six are described; only three are named. Kari and Elisabeth appear in the sign-off and may be two of them |
| Kari, Elisabeth | Named in the site's sign-off; roles unstated ⚠️ | |

Helsesekretærene perform allergitesting, lysbehandling, leggsårbehandling, vortebehandling and assist
in surgery. ✅

Staffing shape: two full-time hudleger, one Friday vikar, three helsesekretærer on dagtid and three on
ettermiddagstid attached to lysbehandlingen. ✅

**History** ✅ — At årsskiftet 22/23, hudspesialistene Joar Austad and Nils-Jørgen Mørk retired after
many years at Rikshospitalets hudavdeling and in part-time practice at Sandvika Bad ans. Sandvika Bad's
offering was merged into Bærum Hudlegekontor.

### 6.6 Getting there

**Bil** ✅ — From E18, follow signs to Slependen, then at the first roundabout toward Tanum (this is
Slependveien). Parking entrance is at the roundabout between Kiwi and the YX petrol station.

**Tog** ✅ — Lokaltog Lillestrøm–Spikkestad / Lillestrøm–Asker, every 15 minutes. Clinic is 250 m north
of Slependen stasjon. From the platform: up the stairs, right, right again onto the road. Pass a white
and red round tower (an old kalkovn); the clinic is the first brick building on the right. Enter and go
**down** the stairs to the underetasje — *not* into Slependen legesenter.

**Parkering** ✅ — The building owner has introduced paid parking. Lysbehandling patients get 20 minutes
free. Parkly or Easypark app recommended (camera permission must be granted in the app for automatic
handling). Without an app, pay at Parkly.no within 48 hours to avoid an invoicing fee; otherwise a giro
arrives by post with a fee added.

### 6.7 Practical notes

- Stay home if you have a luftveisinfeksjon ✅
- Clean hands with sprit or handwash on arrival; keep sensible distance ✅
- Lysbehandling patients asked to observe general smittevernregler ✅

## 7. Page requirements

### 7.1 Forside

Above the fold, in order:

1. Clinic name and a one-line positioning statement
2. **Primary CTA: "Slik får du time"** → page 3. Not a booking button
3. Phone number with telefontid, and the Helsenorge channel for cancellation

Below:

4. The standing notice — *"Vi ligger i underetasjen … ikke Slependen legesenter"*
5. Latest driftsmelding, if any — one or two items, dated, linked into page 6
6. Three-up: *Slik får du time* · *Åpningstider* · *Veibeskrivelse og parkering*
7. Short intro — who the clinic is, avtalespesialist status, the merger with Sandvika Bad
8. Treatment overview — the eight groups, linked into page 2
9. The doctors, short — linked into page 4
10. Footer: address, phone, hours, map link, personvern

Driftsmeldinger sit **third**, directly below the standing notice, so operational changes are readable
without scrolling the page. They render as a full-bleed `wash` band and the standing notice above them is a
`white` card — the inverse of an earlier draft, so only one tinted surface sits under the hero. See
DESIGN.md §6.

**Hard requirement:** the "ikke Slependen legesenter" warning appears on the front page, not only on
the contact page.

### 7.2 Behandlinger

One page, eight anchored sections following §6.4. Each: plain-language description, what the
appointment involves, whether it is prioritised or has capacity. Sticky section navigation on desktop.
Skin-cancer content must state the priority rule plainly without implying self-referral.

### 7.3 Slik får du time

The most important page on the site. Linear, numbered:

1. Get a `henvisning` from your fastlege or another doctor
2. The clinic receives and assesses it
3. You are offered a time — prioritised cases first
4. Expected wait: prioritised vs. uprioritert (`opptil 12 mnd`)

Then: cancellation (48 hours, phone or Helsenorge, fee for missed appointments), what the driftsavtale
means for cost, no video consultation at present, and what to bring.

### 7.4 Hudlegene

Three doctors with credentials and background from §6.5, the helsesekretærer and what they do, and the
clinic history. Portraits are placeholders until real photography exists.

### 7.5 Kontakt og veibeskrivelse

Phone and all three schedules as **three distinct tables**, never merged. Address with map. Car and
train directions verbatim from §6.6. Parking as its own clearly-marked block. The "not Slependen
legesenter" warning stated twice — once at the top, once in the arrival instructions.

### 7.6 Driftsmeldinger

Reverse-chronological dated entries. Holiday closures, schedule changes, staffing notices. Structured
so that adding an entry is the only edit required, and the front page picks up the newest automatically.

## 8. Content principles

- **Plain Norwegian.** Clinical terms are unavoidable in the treatment taxonomy; everything around
  them is written for a worried layperson.
- **De-dated.** Nothing evergreen carries a date. Anything that needs a date belongs in Driftsmeldinger.
- **No accumulated announcements.** The current front page has notices from 2022/23 still live. New
  content is written as standing fact or filed as a dated notice.
- **Calm, not promotional.** No superlatives, no marketing voice. Trust here comes from specificity —
  credentials, precise hours, honest wait times.
- **Honest about the wait.** `Opptil 12 måneder` stays on the site. Hiding it produces angry phone calls.
- We draft; the clinic reviews everything clinical before launch.

## 9. Non-functional requirements

- **Accessibility:** WCAG 2.1 AA. Full keyboard operability, visible focus, semantic headings, AA
  contrast on every text/background pair used, no colour-only signalling, respect
  `prefers-reduced-motion`.
- **Responsive:** mobile-first. A large share of traffic is patients standing at Slependen stasjon
  looking for directions — the travel and parking content must be excellent on a small screen.
- **SEO:** local intent ("hudlege Bærum", "hudlege Sandvika", "hudlege Asker"). Needs real `<title>` and
  meta descriptions per page, `MedicalClinic` structured data with address, phone and opening hours,
  and a sitemap. Rendering strategy affects how well this works — see §11.
- **Performance:** self-hosted fonts, subset woff2, no third-party embeds beyond a map. No CDN calls.
- **Privacy:** no analytics unless the clinic asks for it; if added, a real consent banner is required
  under ekomloven. A personvernerklæring page is required either way.
- **Language:** Norwegian bokmål only. No English version planned.

## 10. Out of scope

- Online booking, referral-status lookup, or journal integration
- Video consultation (Confrere) — explicitly not offered at present
- Any form collecting health information
- Patient login of any kind
- English or other language versions
- Migrating the hudlegen.com domain or DNS (a launch task, not a design task)

## 11. Open questions

Blocking design:

- *(none)*

Blocking build:

1. ~~**Rendering strategy**~~ — **decided**: the existing Vite/React stack, with an authenticated admin
   service for driftsmeldinger added later (§4.3).

   **Still open, and worth settling before launch rather than after: pre-rendering.** As a pure
   client-side SPA the pages render empty to anything that does not execute JavaScript — which includes
   every social preview crawler, and means Google indexes on a delayed second pass. For a clinic whose
   patients arrive through "hudlege Bærum", that is the one technical decision with a direct effect on
   whether they are found. It is cheap to add (`vite-react-ssg`, no stack change), and it composes with
   the planned admin service: the service writes, a webhook triggers a rebuild, the static pages stay
   static and stay indexable. Deferring it is fine; forgetting it is not.

Blocking launch:

2. **PP Eiko commercial webfont licence** from Pangram Pangram.
3. **Clinic confirmation** of the ⚠️ items in §6.2, §6.4 and §6.5 — whether telefontid and
   konsultasjon truly share hours, the two unlabelled rows in the contact table, the lysbehandling
   16:00 start, the UVB‑TL01 spelling, Anne Marie Loven's 09–14 window, and the names of the three
   afternoon helsesekretærer. **The Forside copy already commits to a reading of each**, so these
   block launch, not design.
4. **Egenandel / cost information** — absent today, recommended for an avtalespesialist. Needs input.
5. **Roles for Kari and Elisabeth**, who appear only in the sign-off.
6. **Photography** — see §11.1 for the brief. Placeholders until then.
7. **Clinical review** of all drafted treatment copy.
8. **Personvernerklæring** content, and whether analytics is wanted.

### 11.1 Photography brief

Derived from testing the clinic's existing exterior photo (`BHL_lokale.jpeg`, 1063×709) in the hero.
That image is in place as a working placeholder; this is what a commissioned set needs.

**What the existing photo got right, and should be repeated.** It frames the brick building *and* the
old kalkovn in one shot — the two landmarks the clinic's own directions tell patients to look for
(§6.6). That is not decoration: it is the same navigational cue as the text, and it is the locality
thread DESIGN.md §5 asks for. Any replacement exterior shot must keep both in frame.

**What to fix.**

| | Existing | Needed |
|---|---|---|
| Resolution | 1063×709 — 0.92× on a 2× display, visibly soft | **~2000px on the long edge** |
| Framing | Bottom third is the car park; had to be cropped upward | Framed on building + kalkovn, cars out of shot |
| Light | Blown-out sky, cool blue cast | **Warm light** — DESIGN.md §5; a cool image fights the palette |
| Format | 275 kB unoptimised JPEG | WebP/AVIF with a `srcset`, done once the final image exists |
| Orientation | 3:2 landscape | Landscape is correct — the hero slot was widened to suit it |

**The full set.**

1. **Exterior / hero** — as above. Autumn or low warm sun suits the sand palette; overcast midday does not.
2. **Staff portraits, three doctors** — real rooms, natural light, no studio backdrop, no folded arms.
   Shot to a square or 4:3 crop; they render at `1.5rem` radius on phone and `3rem` from `md` (§4.4).
3. **Interior** — the waiting room and a treatment room, for the Behandlinger and Kontakt pages.
4. **The approach from Slependen stasjon** — optional, but the 250-metre walk and the "down the stairs
   to the underetasje, not Slependen legesenter" instruction are the site's most-repeated correction.
   A photograph of the actual entrance would do more than the paragraph does.

**Out of bounds** (DESIGN.md §5): stock clinicians, blue-lit laboratory imagery, and close-up diseased
skin on public pages.

## 12. Milestones

Tracking the README, refined:

- [x] Research the current site and the Stø references; write this spec
- [x] `DESIGN.md` — colour, typography, spacing, graphical language, component rules
- [x] Responsive landing-page wireframes
- [ ] Fully responsive landing-page design, built
- [ ] Remaining five pages
- [ ] Decide rendering strategy and build out
- [ ] Content review with the clinic, licence, launch

## Appendix — sources

- Current site: <https://www.hudlegen.com/> — `/hovedside`, `/behandlinger`, `/kontakt-oss`,
  `/veibeskrivelse`, read 2026-09-14
- Design reference: <https://stoe.no/>
- Stø brand guide: <https://sto.anti.guide/verktøykasse/farger> and
  <https://sto.anti.guide/verktøykasse/typografi>
