# Design document — Bærum Hudlegekontor

Status: draft 1 · 2026-09-14
Requirements live in [SPECS.md](SPECS.md). This document defines the visual system only.

Reference: **Stø AS** (<https://stoe.no/>) and the Stø brand guide
(<https://sto.anti.guide/verktøykasse/farger>, <https://sto.anti.guide/verktøykasse/typografi>).
The brief is a *close homage*: Stø's palette architecture, typographic pairing and layout patterns,
adapted to a specialist medical practice.

---

## 1. Design principles

1. **Calm over persuasive.** Nobody arrives here to be convinced. They arrive worried, or looking for a
   phone number. Trust is built with specificity — real credentials, exact hours, honest wait times —
   not with adjectives.
2. **The practical is the content.** Parking, directions, telefontid and the referral path are not
   footer material. They are the product.
3. **One loud thing per view.** Stø's discipline: a single signature accent, used sparingly, carries
   attention. Everything else is quiet.
4. **Editorial, not clinical-corporate.** Generous whitespace, strong type, hairline structure. No
   gradients, no drop shadows, no stock smiling doctors.
5. **Legible before beautiful.** WCAG 2.1 AA is a legal floor here, not an aspiration. Every pair in
   §2.5 is measured, not estimated.

## 2. Colour

### 2.1 The system

| Token | Hex | OKLCH | Role |
|---|---|---|---|
| `paper` | `#fdf9f6` | `oklch(0.985 0.006 70)` | Page background. Warm white, not pure white |
| `white` | `#ffffff` | `oklch(1 0 0)` | Raised surfaces — cards, sticky header |
| `ink` | `#093d05` | `oklch(0.315 0.099 142)` | Primary text. Also dark section fills |
| `moss` | `#315e04` | `oklch(0.432 0.122 134)` | Secondary text, subheads, quiet icons |
| **`signal`** | `#fcbc7c` | `oklch(0.840 0.110 65)` | **Signature. Fills only — CTA, nav state, emphasis** |
| `signal-hover` | `#f1ab6b` | `oklch(0.795 0.115 63)` | Hover/active state for `signal` fills |
| `signal-deep` | `#7d4a07` | `oklch(0.460 0.100 65)` | Signature as *text* — links, focus rings, icons. Also `--primary` |
| `wash` | `#feebd6` | `oklch(0.950 0.035 70)` | The driftsmeldinger band. Not the notice block — see §6 |
| `sand-light` | `#dec3a5` | `oklch(0.832 0.051 70)` | Support surface, image mats |
| `sand-warm` | `#ba9771` | `oklch(0.699 0.067 69)` | Support, decorative only |
| `sand-dark` | `#68543e` | `oklch(0.460 0.043 69)` | Muted text, captions, metadata |
| `muted-surface` | `#f7f3ef` | `oklch(0.966 0.007 70)` | Subtle alternating band |
| `line` | `#93897e` | `oklch(0.635 0.020 70)` | **Control boundaries** — inputs, outline buttons. 3.28:1 |
| `rule` | `#e3ddd6` | `oklch(0.900 0.012 70)` | Decorative editorial rules **only** — see §2.6 |
| `destructive` | `#a21a1b` | `oklch(0.460 0.170 27)` | Errors. Rare — there are no forms in v1 |

### 2.2 What came from Stø, and what changed

**Kept verbatim:** `ink` is Stø's Dark Green `#093d05`. `moss` is Racing Green `#315e04`. All three
sand tones are Stø's support palette unchanged.

**Changed:** Stø's Signature Green is `oklch(0.822 0.250 137)` — electric lime at chroma 0.250. The
role is kept exactly (bright fill, dark text on it, never large areas); the hue moved to **65°** and
chroma dropped to 0.110.

Two reasons. First, Stø's own support sands sit at hue ~69°, so a signature at 65° folds the palette
into a **single warm axis played against the green anchor**, rather than two accents competing.
Second, on dermatology content a saturated green accent reads as irritation, and greens adjacent to
skin photography make skin look sallow.

**Dropped:** Stø's secondary purple (`#c09fff`, `#e7daff`). It has no job here and would be a third
hue family.

**Added:** `signal-deep`. Stø's signature cannot be text — at 1.66:1 on white it fails AA badly, and
ours is no better (1.66:1 on white, 1.59:1 on paper). Stø solves this by never using it as text. We need a link colour and a
focus ring in the signature hue, so `signal-deep` is the same hue at **L 0.46**.

L 0.46 is not an aesthetic pick. It is the lightest value at which `signal-deep` survives *every* role
the component library puts it in — including shadcn's `hover:bg-primary/80`, which dims the fill on
hover and therefore **lowers** contrast against white text. At L 0.52 that hover state lands at
3.78:1 and fails; at L 0.46 it clears at 4.61:1. See §8.1.

**Added:** `line` and `rule`, splitting one job into two. A decorative editorial hairline and a control
boundary have different legal requirements — 1.4.11 demands 3:1 of the second and nothing of the first
— so they cannot be the same token. `line` bounds controls at 3.28:1; `rule` draws section dividers.

### 2.3 The signature rule

Stø's guide is explicit, and it carries over unchanged:

> Signature Green shall only be used to emphasize important information — it is strong and always pops
> when used sparingly, and should therefore not be used to fill large areas.

For this site that means `signal`:

- **is** the primary CTA fill, the active nav indicator, the marker on a prioritised item, and the
  accent rule above a section heading
- **is not** a section background, a card background, a hero fill, or a decorative band
- **never carries text other than `ink`**
- appears **at most twice per viewport**

`wash` is what fills areas. `signal` is what points at things.

### 2.4 Hue discipline

Two families only, and they do different work:

- **Green** (`ink`, `moss`) — structure and text. Grounds the page, carries authority.
- **Warm** (`signal`, `signal-deep`, `wash`, the sands) — surfaces, accent, human warmth.

Green never appears as a *surface* larger than a section; warm never appears as *body text*.

### 2.5 Verified contrast

Measured, not estimated. Blank = passes AA body text (≥4.5:1) · `*` = large text (≥18.66px bold /
24px regular) and UI components only (≥3:1) · `x` = fails.

| text ↓ / surface → | `paper` | `white` | `wash` | `muted` | `sand-light` | `signal` | `ink` | `moss` | `sand-dark` |
|---|---|---|---|---|---|---|---|---|---|
| `ink` | 11.93 | 12.49 | 10.75 | 11.31 | 7.41 | 7.51 | — | 1.63 x | 1.74 x |
| `moss` | 7.34 | 7.68 | 6.61 | 6.96 | 4.56 | 4.62 | 1.63 x | — | 1.07 x |
| `sand-dark` | 6.85 | 7.18 | 6.17 | 6.50 | 4.26 \* | 4.31 \* | 1.74 x | 1.07 x | — |
| `signal-deep` | 7.03 | 7.36 | 6.33 | 6.66 | 4.36 \* | 4.42 \* | 1.70 x | 1.04 x | 1.03 x |
| `white` | 1.05 x | — | 1.16 x | 1.10 x | 1.69 x | 1.66 x | 12.49 | 7.68 | 7.18 |
| `wash` | 1.11 x | 1.16 x | — | 1.05 x | 1.45 x | 1.43 x | 10.75 | 6.61 | 6.17 |
| `signal` | 1.59 x | 1.66 x | 1.43 x | 1.51 x | 1.01 x | — | 7.51 | 4.62 | 4.31 \* |
| `destructive` | 7.43 | 7.78 | 6.69 | 7.05 | 4.61 | 4.68 | 1.61 x | 1.01 x | 1.08 x |

Non-text tokens, measured against `paper`: `line` **3.28:1** (clears the 3:1 control-boundary rule),
`rule` **1.29:1** (decorative only, exempt).

Reading the table:

- `ink` on `paper` at **11.93:1** is the workhorse pair. Body text is always this.
- `signal` on `ink` at **7.51:1** is the one place the signature may be text — on dark green sections.
- `moss` and `sand-dark` both pass on every light surface; use `sand-dark` for metadata, `moss` for
  subheads.
- `signal-deep` on `paper` at **7.03:1** is the link colour, the focus ring and `--primary`.

### 2.6 Forbidden combinations

- **`rule` never bounds a control.** At 1.29:1 on paper it fails the 3:1 non-text contrast rule of
  WCAG 1.4.11, so any border that bounds a control or conveys state uses `line` (3.28:1) or
  `signal-deep` (7.03:1). `rule` is for decoration: section dividers, the header's bottom edge, card
  borders and table row separators. The two are separate tokens precisely so this cannot be got wrong
  by accident. **Consequence to watch:** §6 makes a linked card's whole surface the click target — the
  moment a card becomes a control, its border must move from `rule` to `line`.
- **Never `signal` as text on any light surface** (1.43–1.66:1).
- **Never `white` or `wash` text on `sand-light`** (1.69:1, 1.45:1).
- **Never `moss` on `ink`** (1.63:1) — a green-on-green trap that looks plausible in Figma.
- `sand-dark` and `signal-deep` on `sand-light` or `signal` pass only at large sizes (4.26–4.42:1).
  Body text there must be `ink`.
- No colour-only signalling anywhere: prioritised items, closures and warnings carry an icon or a
  label as well as a colour.

### 2.7 Dark theme

**Out of scope for v1.** The scaffold's `.dark` block ships unused; it should be deleted rather than
left to drift, and designed deliberately if it is ever wanted. A patient-information site has no
strong case for one.

## 3. Typography

### 3.1 Typefaces

| | Face | Weights | Used for |
|---|---|---|---|
| Display | **PP Eiko** (Pangram Pangram, Caio Kondo, 2021) | Medium only | Large headings only |
| Text | **Inter Variable** | 400, 500, 600 | Everything else |

This is Stø's pairing exactly. Their guide specifies PP Eiko "used exclusively for large headings,
available in one weight only", with Inter as "the primary workhorse font for all text lengths,
subheadings, and navigation". Thin and Heavy are installed locally but **are not part of this system**.

**Constraints on PP Eiko.** It is a high-contrast display serif. Its hairlines disappear at text sizes
and it is not a UI face.

- Minimum size **28px** for display *copy* — headings. Never smaller, on any breakpoint.
- **The wordmark is exempt.** A logotype is not display copy: it is read as a mark, not a sentence, and
  a 28px wordmark would dominate a 72px header. It sets at 21px desktop / 18px below `md`, and **18px
  is its floor** — below that PP Eiko's hairlines start to break up. This is the only exemption.
- Never for body copy, labels, buttons, nav, tables, or captions.
- Never uppercase — the high stroke contrast makes uppercase settings look broken.
- Glyph coverage verified: 665 codepoints, full Norwegian (æ ø å Æ Ø Å) plus proper en/em dashes and
  typographic quotes.
- **Licensing:** currently desktop-licensed for design work only. A Pangram Pangram commercial webfont
  licence is required before launch. Until then the font file stays out of version control.

### 3.2 Display scale — PP Eiko Medium

| Token | Size | Line height | Tracking | Use |
|---|---|---|---|---|
| `display-xl` | `clamp(2.75rem, 6vw, 4rem)` | 1.05 | 0 | Front-page hero, once per site |
| `display-l` | `clamp(2.25rem, 4.5vw, 2.75rem)` | 1.05 | 0 | Page titles (h1) |
| `display-m` | `clamp(1.75rem, 3vw, 2.5rem)` | 1.10 | 0 | Section headings (h2) |

**Display leading is 1.05, not Stø's 1.0.** This is a Norwegian-specific departure: at `1.0` the ring
on **å** and **Å** collides with the descenders of the line above, and Norwegian headline copy hits that
pair constantly (`Slik får du time`, `Åpningstider`). Stø's own Swedish/Norwegian display copy is
mostly single-line, so their `line-height: 1em` never has to survive it. Everything else in §3.2 is
their observed value.

**Tracking is zero.** Stø's production CSS sets no `letter-spacing` anywhere on the site, and PP Eiko
is drawn to be set solid. An earlier draft of this document specified negative tracking on display
type; that was an assumption, and observation contradicted it. Ceiling sizes (`4rem`, `2.75rem`) and
the display leading does not — see above. Display text always sets
`text-wrap: balance`.

### 3.3 Text scale — Inter

| Token | Size | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `title-l` | 1.375rem | 1.25 | 0 | 500 | h3, card titles |
| `title-m` | 1.125rem | 1.35 | 0 | 500 | h4, table headers |
| `lead` | 1.1875rem | 1.55 | 0 | 400 | Hero subtitle, page intros |
| `body` | 1.0625rem | 1.65 | 0 | 400 | Default body copy |
| `body-s` | 0.9375rem | 1.55 | 0 | 400 | Dense content, table cells |
| `caption` | 0.8125rem | 1.45 | +0.01em | 400 | Metadata, dates, footnotes |
| `eyebrow` | 0.75rem | 1.20 | +0.09em | 500 | Uppercase section labels |

`eyebrow` and `caption` are the only places tracking is non-zero, and the deliberate departure from
Stø's zero-tracking rule: uppercase Inter set solid at 12px is genuinely hard to read, and 13px
metadata benefits from a hair of air. Everything else in the system sets tracking to 0.

Body sits at **17px** with 1.65 leading. Stø runs 16px at 1.5 — this is a deliberate departure, not an
oversight. This site is read by worried people and by older patients; the extra pixel and the looser
leading are not decorative.

Weight follows Stø's practice rather than its written guide: the brand guide says "Inter Regular", but
production uses Inter **Medium (500)** for nav, labels, buttons and subheads roughly four times as
often as 400. Body copy stays 400; interface text is 500.

### 3.4 Rules

- **Casing:** sentence case everywhere. Norwegian does not title-case headings. `eyebrow` is the only
  uppercase style in the system.
- **Measure:** 62–72 characters. Text containers cap at `42rem`.
- **Alignment:** left, always. No centred paragraphs; centred headings only in the hero.
- **Hyphenation:** `hyphens: auto` with `lang="nb"`. Norwegian compounds are long
  (`lysbehandling`, `hudlegekontor`) and will otherwise blow out narrow columns.
- **Numerals:** tabular figures (`font-variant-numeric: tabular-nums`) in every schedule table so
  times align in columns.
- **Ranges:** en dash, unspaced — `09:00–11:30`, never a hyphen.
- **Quotes:** Norwegian guillemets `«…»`.
- **Phone:** always formatted `67 83 50 00`, always a `tel:` link, never wrapped across lines.
- **Tracking:** zero everywhere except `eyebrow` (+0.09em) and `caption` (+0.01em). Both are small
  sizes where a little tracking buys legibility; everything else follows Stø and sets none.
- **Emphasis:** Inter 500 weight. Never italic — PP Eiko has no italic and Inter italic is off-key
  against it.

## 4. Layout

### 4.1 Grid and containers

Aligned to Stø's production token values (§9.1).

- 12-column grid. Page gutters: `1.5rem` phone · `2rem` tablet · `4rem` desktop — Stø's
  `--stoe-spacing-margin-*`.
- `container-wide` — `80rem` (1280px), the Forside's section container. Stø's `container-xl`.
- `container` — `62rem` (992px), Stø's `container-md`. Reserved for the interior single-column pages
  (Slik får du time, Driftsmeldinger); **not used on the Forside**, where pulling prose sections to
  62rem would shift their left edge inward and break vertical alignment against the grids.
- `container-text` — `42rem` (672px), running prose.

**Container widths are outer widths, inclusive of gutters.** With `box-sizing: border-box`,
`max-width: 1280px` plus `padding-inline: 4rem` yields 1152px of content. That is the intent — the
number caps the band, not the text.

Stø's own `container-sm` is `48rem`; we run prose narrower at `42rem`. At 17px body that is ~68
characters against ~78 — inside the 62–72 target of §3.4, where `48rem` would not be.

### 4.2 Breakpoints

Tailwind defaults: `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280. Stø's scale is identical from 768 up
(48/64/80/96rem) and adds a 480px step Tailwind lacks; if a layout needs it, add `xs: 30rem` rather
than stretching `sm`. Design mobile-first — a large share of traffic is patients standing at Slependen
stasjon looking for directions.

### 4.3 Spacing

4px base. `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 96 · 128 · 160`.

`20` and `40` exist because the phone rhythm is `2.5rem`; `40` is that rhythm and `20` is its half.
**Half-rhythm** is how sections are padded: `.sec` takes half the row's figure top and bottom, so two
adjacent sections sum to the full rhythm. `.sec-fill` (tinted or dark bands) takes the full figure, so
the band has room to breathe.

Section rhythm, from Stø's `--stoe-spacing-section-gap-*`:

| | Phone | Tablet | Desktop |
|---|---|---|---|
| Between sections (large) | `2.5rem` | `2.5rem` | `6rem` |
| Within a section (medium) | `2rem` | `3rem` | `3rem` |
| Tight grouping (small) | `0.75rem` | `1.5rem` | `1.5rem` |
| Heading block → buttons | `1.5rem` | `3rem` | `3rem` |

Note how sharply this compresses on phone — `2.5rem` between sections, not a scaled-down `6rem`. Stø
does not simply shrink desktop spacing; mobile is its own rhythm.

### 4.4 Radius

**Large surfaces are heavily rounded. Buttons are pills. Nothing is square.**

| Element | Phone | Tablet / Desktop | Stø token |
|---|---|---|---|
| Hero and feature surfaces | `3rem` | `12rem` | `radius-large-*` |
| Section fills, large images | `3rem` | `6rem` | `radius-medium-*` |
| **Full-bleed bands** | `0` | `0` | — |
| Cards, inline images | `1.5rem` | `3rem` | `radius-small-*` |
| Inputs, small controls | `0.25rem` | `0.25rem` | `radii-base` |
| Buttons, chips, nav pills | `9999px` | `9999px` | `radii-full` |

This is the single most characteristic thing about the Stø surface language, and it is aggressive —
`12rem` is 192px of corner radius on a desktop feature block. The soft, generously rounded slab played
against tight editorial type *is* the look. Radius scales down hard on phone, where a 12rem corner
would consume the whole element.

### 4.5 Elevation

None. No box shadows anywhere — confirmed against Stø's production CSS, which declares
`box-shadow: none`. Separation comes from `paper` vs `white` vs `wash` surfaces, from generous radius,
and from hairline rules. A sticky header separates with a `1px rule` bottom border, not a shadow.

## 5. Graphical language

**Photography.** Documentary, natural light, warm cast to sit with the palette. The building, the
railway, Slependen, the waiting room, hands at work, real portraits in real rooms. Explicitly not:
stock smiling clinicians, blue-lit laboratory imagery, close-up diseased-skin photography on public
pages. Images are full-bleed or grid-aligned, never inset with a border, corners rounded per §4.4.

**Locality as a visual thread.** The clinic's own directions describe a white-and-red kalkovn by the
railway. That landmark, the brick building and the Slependen setting are the honest visual identity
here — a clinic that has been in one specific place for a long time.

**Icons.** Lucide, already installed. Functional only — never decorative, never one per heading.
`1.25em`, `1.5px` stroke, inherit colour. Every icon that carries meaning gets a text label too.

**Rules and structure.** 1px `rule` hairlines separate editorial sections. A 3px `signal` rule above a
section heading is the one permitted decorative use of the signature.

**Motion.** `200ms ease-in-out`, matching Stø's production transition for every interactive state. Nothing parallaxes, nothing
auto-plays, nothing moves on scroll except the header border. All motion inside
`@media (prefers-reduced-motion: no-preference)`.

## 6. Components

**Header.** Sticky, `white`, 1px `rule` bottom border. Wordmark left; nav Inter 500 `body-s`. Active
nav item carries a `signal` underline 2px, `font-weight: 600` and `aria-current="page"`. **Below `lg`
(1024px), nav collapses to a sheet.**

An earlier draft said `md`. Measured, the five nav items plus the wordmark need **695px** against the
**704px** available inside a 768px viewport — a 9px margin, which any font fallback or a slightly
longer label would eat. `lg` is the honest breakpoint.

**The header does not carry the phone number.** An earlier draft put it there permanently on the
grounds that it is the site's second-most-requested item (SPECS §3). It now lives in the Forside hero
and on the Kontakt page instead, keeping the header quiet. The tradeoff is real and stated here so it
is not rediscovered: on interior pages — Behandlinger, Hudlegene — there is then no phone number above
the footer. If that proves wrong in use, the fix is a `tel:` link in the header on interior pages only,
not a global one.

**Buttons.**

| Variant | shadcn `variant` | Fill | Text | Border | Use |
|---|---|---|---|---|---|
| Signature | `signature` (added) | `signal` → `signal-hover` | `ink` | none | One per view. "Slik får du time" |
| Primary | `default` | `signal-deep` | `white` | none | Ordinary actions |
| Secondary | `outline` | transparent | `ink` | 1px `line` | Supporting actions |
| Tertiary | `link` | none | `signal-deep` | 1px underline | Inline links |

Minimum height **48px** (Stø's `min-height: 3rem`), padding `0.75rem` block / `1rem` inline.

**Target size.** Controls — buttons, nav items, the menu toggle — are at least 44×44px. Inline links
inside running prose are exempt, following WCAG 2.2 SC 2.5.8's inline exception; forcing 44px on them
would wreck the leading. The active nav item carries `font-weight: 600` **as well as** the `signal`
underline, because that underline is 1.66:1 on `white` and cannot be the only signal of state. Focus: **2px solid `signal-deep` outline at 2px offset** — a solid outline,
not a translucent halo (§8.1). Never `outline: none`.

The distinction between Signature and Primary is the design rule made structural. `signature` is a
separate variant you have to reach for deliberately, which is what keeps §2.3's "at most twice per
viewport" honest — it cannot be the default by accident.

**Links in prose.** `signal-deep`, underlined with `text-underline-offset: 0.2em`. Underline is never
removed; colour alone is not a signal.

**Cards.** `white` on `paper`, radius per §4.4 (`1.5rem` phone / `3rem` tablet and desktop), 1px
`rule`, `24px` padding. No shadow, no hover lift.
Whole card is the click target when it links somewhere.

**Schedule tables.** Three separate tables — telefontid, konsultasjon, lysbehandling — each with its
own heading, never merged. Real `<table>` markup with `<caption>` and `<th scope>`. Tabular numerals.
Day column `moss`, times `ink`. Row separators are 1px `rule`. On mobile they stack to
definition-list layout rather than scrolling horizontally.

**Notice block.** For standing warnings — the *"ikke Slependen legesenter"* correction. `white` fill
on `paper`, **`radii-base` 4px** — the one component that does *not* take the §4.4 surface radius,
because a large radius on a ~90px-tall band clamps into a stadium and reduces the left border to a
crescent. 3px `signal` left border, icon plus a text label. The block is defined by that edge and its
icon rather than by a fill. This is the component that carries *"Vi ligger i underetasjen —
ikke i Slependen legesenter"*.

**The dark surface.** The page gets **exactly one** ink surface above the footer, and it is the
*Slik får du time* card in the shortcut row. `ink` fill, `paper` title, `sand-light` body, `signal`
link — 11.93:1 / 7.41:1 / 7.51:1. Its two siblings stay `white` on `paper`, so the row itself carries
the hierarchy: the primary task is the heaviest thing in it.

This is capped by §2.4 — green is never a surface larger than a section, and two dark surfaces on one
page cancel each other out. Applying it to a whole section, to the referral steps, or to Hudlegene were
all viable and all rejected for that reason. If the dark surface ever moves, it *moves*; it does not
multiply.

What may sit on an ink surface, measured: `paper` 11.93 · `white` 12.49 · `wash` 10.75 · `signal` 7.51
· `sand-light` 7.41 · `sand-warm` 4.61 (body, tight) · `line` 3.64 (UI boundaries only). Never `moss`
(1.63) or `sand-dark` (1.74). Decorative dividers on ink: `paper` at 25%.

**Driftsmeldinger band.** Full-bleed `wash`, not a card, at the `.sec-fill` rhythm (§4.3).

The tint belongs to the *updates*, not the warning. An earlier draft had it backwards — a `wash` notice
above a white driftsmelding card above white shortcut cards — and the middle block vanished between two
surfaces it matched. Inverting it leaves exactly one tinted surface in this part of the page, and it is
the one carrying time-sensitive information.

Everything on `wash` clears AA with no substitutions: body `ink` 10.75:1, eyebrow and date `sand-dark`
6.17:1, links `signal-deep` 6.33:1. That is the practical argument for `wash` over the warmer sands —
on `sand-light` the standard link colour drops to 4.36:1 and the eyebrow to 4.26:1, both failing, so
that surface would need its own exceptions.

The band's luminance step against `paper` is only 1.11:1; what separates it is the hue shift plus the
full-bleed shape and `.sec-fill` padding. It is not carrying an accessibility job — the text on it is.

**Air around the notice.** The standing notice is a contained block, not a section, so it carries no
section padding of its own. It needs an explicit bottom margin at the half-rhythm (§4.3): 48px desktop,
20px phone. Without it the notice sits flush against whatever surface follows, which is exactly how the
first draft of this zone failed.

**Muted bands.** Two sections take `muted` — *Om kontoret* and *Hudlegene*. It is a near-invisible
step (1.05:1 against `paper`), and that is the point: it groups the page's two "about us" sections
without competing with the `wash` band or the ink card. `wash` was tried on Hudlegene and reverted,
as were `sand-light`, `sand-warm`, `moss` and `ink` — none earned the prominence they cost, and `wash`
belongs to driftsmeldinger alone.

**Front-page composition.** Hero direction A: an asymmetric split, text left at `1.15fr`, image right
at `.85fr`, collapsing to one column below `lg`. Two rejected alternatives are kept on the canvas as a
decision record — an image slab with an overlaid panel, and a centred typography-led hero. A was chosen
for being calm and readable and for not depending on photography the clinic does not yet have.

**Prioritised marker.** Skin-cancer referrals are prioritised; that is shown with a `signal` chip
containing `ink` text and the word "Prioritert", never with colour alone.

**Footer.** `ink` fill, `paper` text — 11.93:1. Four columns: contact and address · hours summary ·
pages · practical (parkering, personvern, driftsmeldinger). `signal` permitted here as a heading accent
at 7.51:1. Below `md`, single column.

## 7. Accessibility

Target **WCAG 2.1 AA**, a legal requirement under forskrift om universell utforming av IKT.

- Every text/surface pair used ships from the §2.5 table. Nothing improvised.
- `rule` never bounds a control; `line` does (§2.6).
- Visible focus on every interactive element; logical tab order; skip-to-content link.
- **The focus ring changes colour on ink.** `signal-deep` is 1.70:1 against `ink` and fails 1.4.11
  there, so dark surfaces — the shortcut card and the footer — take a `paper` ring at 11.93:1.
- Semantic headings, one `h1` per page, no level skipping.
- `lang="nb"` on `<html>`.
- Full keyboard operability. No hover-only content.
- `prefers-reduced-motion` respected.
- Controls ≥44×44px; inline prose links follow the WCAG 2.2 2.5.8 inline exception.
- Real landmarks: `header`, `nav`, `main`, `footer`.
- Tested at 200% zoom and 320px width — no horizontal scrolling.

## 8. Implementation

### 8.1 Replacing the scaffold tokens

`webapp/src/index.css` currently carries stock shadcn tokens with a rose primary
(`oklch(0.59 0.22 1)`). Replace the `:root` block wholesale, **delete the `.dark` block** (§2.7), and
**delete the `--sidebar-*` and `--chart-*` tokens** — neither a sidebar nor a chart component is
installed, and unused tokens drift.

The mapping below is built on one rule: **no shadcn slot may hold a value that is unsafe in any role
that slot is actually used for.** The installed components were audited to establish those roles.

```css
:root {
  /* ---- Layer 1: brand primitives ---- */
  --bhl-paper:          oklch(0.985 0.006  70);   /* #fdf9f6 */
  --bhl-ink:            oklch(0.315 0.099 142);   /* #093d05  Stø Dark Green   */
  --bhl-moss:           oklch(0.432 0.122 134);   /* #315e04  Stø Racing Green */
  --bhl-signal:         oklch(0.840 0.110  65);   /* #fcbc7c  the signature    */
  --bhl-signal-hover:   oklch(0.795 0.115  63);   /* #f1ab6b */
  --bhl-signal-deep:    oklch(0.460 0.100  65);   /* #7d4a07  text-safe        */
  --bhl-wash:           oklch(0.950 0.035  70);   /* #feebd6 */
  --bhl-sand-light:     oklch(0.832 0.051  70);   /* #dec3a5  Stø support */
  --bhl-sand-warm:      oklch(0.699 0.067  69);   /* #ba9771  Stø support */
  --bhl-sand-dark:      oklch(0.460 0.043  69);   /* #68543e  Stø support */
  --bhl-muted:          oklch(0.966 0.007  70);   /* #f7f3ef */
  --bhl-line:           oklch(0.635 0.020  70);   /* #93897e  control boundary, 3.28:1 */
  --bhl-rule:           oklch(0.900 0.012  70);   /* #e3ddd6  decorative only, 1.29:1  */
  --bhl-danger:         oklch(0.460 0.170  27);   /* #a21a1b */

  /* ---- Layer 2: shadcn slots ---- */
  --background:           var(--bhl-paper);
  --foreground:           var(--bhl-ink);
  --card:                 oklch(1 0 0);
  --card-foreground:      var(--bhl-ink);
  --popover:              oklch(1 0 0);
  --popover-foreground:   var(--bhl-ink);

  /* primary is used as BOTH bg-primary AND text-primary/border-primary,
     so it must be text-safe. The bright signature lives in --signature. */
  --primary:              var(--bhl-signal-deep);
  --primary-foreground:   oklch(1 0 0);

  --secondary:            var(--bhl-wash);
  --secondary-foreground: var(--bhl-ink);
  --muted:                var(--bhl-muted);
  --muted-foreground:     var(--bhl-sand-dark);
  --accent:               var(--bhl-wash);
  --accent-foreground:    var(--bhl-ink);
  --destructive:          var(--bhl-danger);

  /* border and input both bound CONTROLS (outline button, inputs),
     so both are control-safe. Decoration uses --rule, never these. */
  --border:               var(--bhl-line);
  --input:                var(--bhl-line);
  --ring:                 var(--bhl-signal-deep);

  --radius:               0.25rem;
}

@theme inline {
  --font-sans:    "Inter Variable", system-ui, sans-serif;
  --font-display: "PP Eiko", Georgia, serif;

  /* extra roles shadcn has no slot for — available as utilities:
     bg-signature, text-signature-foreground, border-rule, text-moss, … */
  --color-signature:            var(--bhl-signal);
  --color-signature-hover:      var(--bhl-signal-hover);
  --color-signature-foreground: var(--bhl-ink);
  --color-rule:                 var(--bhl-rule);
  --color-moss:                 var(--bhl-moss);
  --color-wash:                 var(--bhl-wash);
  --color-sand-light:           var(--bhl-sand-light);
  --color-sand-warm:            var(--bhl-sand-warm);
  --color-sand-dark:            var(--bhl-sand-dark);
}

/* The one CSS override the tokens cannot express — see "the ring halo" below. */
:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### 8.1.0 shadcn's radius and control sizes are not this system's

`buttonVariants` hard-codes `rounded-md`. With `--radius: 0.25rem` that computes to **2px** —
visually square, against §4.4's `9999px` for buttons. The size variants (`xs`, `sm`, `icon-xs`,
`icon-sm`) each re-declare their own radius and would override a base change, so every one of them
moves to `rounded-full`.

`size="lg"` also ships `h-10` (40px) and `px-2.5` (10px) against §6's 48px minimum and `1rem` inline.
`lg` is the CTA size on this site, so it becomes `h-12 px-4`.

`Badge` needs no change: `rounded-4xl` resolves to 20px on a 20px-tall chip, already a pill.

### 8.1.1 Why `--primary` is not the signature

`--primary` cannot hold `signal`. The installed components use it as text and as a border, not only as
a fill:

| File | Usage | Requires |
|---|---|---|
| `button.tsx:16`, `badge.tsx:17` | `link` variant — `text-primary` | ≥4.5:1 on `paper` |
| `field.tsx:130` | `[&>a:hover]:text-primary` | ≥4.5:1 on `paper` |
| `field.tsx:101` | checked label — `border-primary` | ≥3:1 on `paper` |
| `button.tsx:11`, `badge.tsx:12` | `default` variant — `bg-primary` + `hover:bg-primary/80` | ≥4.5:1 vs `--primary-foreground`, **at 80% too** |

`signal` is 1.59:1 on paper. Putting it in `--primary` would fail three of those four outright. So
`--primary` is `signal-deep`, and the bright chip becomes an added `signature` variant:

```tsx
// button.tsx — add to buttonVariants
signature:
  "bg-signature text-signature-foreground hover:bg-signature-hover",
```

### 8.1.2 The two values solved by measurement

**`hover:bg-primary/80`.** shadcn dims the primary fill on hover, which *reduces* contrast against
white text rather than increasing it. `signal-deep` at L 0.52 gives 3.78:1 at 80% — a fail reachable
only by hovering, which is exactly the kind of bug that ships. L 0.46 gives **4.61:1**. That is why
`signal-deep` is L 0.46 and not L 0.52.

**`bg-destructive/20`.** `text-destructive` on `bg-destructive/20` at `#b12d29` lands on 4.44:1 —
under by 0.06. At `oklch(0.460 0.170 27)` = `#a21a1b` it clears at **5.19:1**.

### 8.1.3 The ring halo — the one thing tokens cannot fix

Every component sets `focus-visible:border-ring` (solid) plus `ring-ring/50` (a 3px translucent halo).
The halo composites to 2.11:1 against paper, and **no colour fixes it**: a 50% wash of any hue over a
near-white background is mathematically capped well under 3:1 unless it is nearly black, which would
abandon the signature hue.

The solid `border-ring` at 7.03:1 is the compliant indicator under WCAG 1.4.11 — the halo is
decorative reinforcement. Rather than rely on that reading, the `:focus-visible` rule above draws a
solid 2px outline at 2px offset on everything. It is the only override in the system, and it is why
§6 specifies a solid outline rather than a ring.

### 8.1.4 Verification

Every composite the installed components can produce was measured against the final tokens:

| Composite | Result |
|---|---|
| `bg-primary` + `text-primary-foreground` | 7.36:1 |
| `hover:bg-primary/80` + white | 4.61:1 |
| `text-primary` on paper / white / muted | 7.03 / 7.36 / 6.66:1 |
| `border-primary`, `bg-primary/5` + ink | 7.03:1 · 11.07:1 |
| `border-input`, `bg-input/30`, `bg-input/50` + ink | 3.28:1 · 8.76:1 · 7.01:1 |
| `border-border` (outline button) on paper | 3.28:1 |
| focus outline on paper | 7.03:1 |
| `bg-secondary` / `hover:bg-secondary/80` + ink | 10.75 / 10.99:1 |
| `hover:bg-muted` + ink · `text-muted-foreground` | 11.31:1 · 6.85:1 |
| `text-destructive` on `/10` and `/20` | 6.26:1 · 5.19:1 |
| `bg-signature` + ink, hover | 7.51:1 · 6.41:1 |

No component audit is required on adoption. Re-run the check if a token changes or a new shadcn
component is added.

### 8.2 Fonts

Inter Variable is already installed via `@fontsource-variable/inter`. PP Eiko must be self-hosted:

```
webapp/src/assets/fonts/ppeiko-medium.woff2   # gitignored until licensed
```

Subset and convert from the local desktop file (Latin + Norwegian, punctuation):

```sh
pyftsubset ~/Library/Fonts/ppeiko-medium.otf \
  --output-file=webapp/src/assets/fonts/ppeiko-medium.woff2 \
  --flavor=woff2 \
  --unicodes="U+0000-00FF,U+2010-2027,U+00C6,U+00D8,U+00C5,U+00E6,U+00F8,U+00E5" \
  --layout-features="kern,liga"
```

```css
@font-face {
  font-family: "PP Eiko";
  src: url("./assets/fonts/ppeiko-medium.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@theme inline {
  --font-sans:    "Inter Variable", system-ui, sans-serif;
  --font-display: "PP Eiko", Georgia, serif;
}
```

`font-display: swap` with a serif fallback — the fallback is only ever seen on headings, where a
flash is acceptable and an invisible heading is not.

### 8.3 Docker

The dev container mounts the repo, not `~/Library/Fonts`. The subset woff2 must live inside
`webapp/` to be served. Add it to `webapp/.gitignore` until the licence is bought.

## 9. Open items

1. ~~**Visual verification against stoe.no.**~~ **Closed 2026-09-14** — see §9.1.
2. **PP Eiko commercial webfont licence** — required before launch.
3. **Photography** — the graphical language in §5 assumes real photography exists. Until it does,
   layouts use neutral placeholders sized to the final crops.
4. **Wordmark.** The clinic has no logo. Set in PP Eiko Medium as a wordmark for now; a real mark is a
   separate piece of work.
5. **Photography.** The graphical language in §5 assumes real photography exists; until it does,
   layouts use neutral placeholders sized to the final crops.

### 9.1 Verification against Stø's production CSS

Closes open item 1. stoe.no is a Next.js site whose styles are emitted inline with a full
`--stoe-*` design-token layer, so the real values were read directly rather than estimated from
screenshots.

**Confirmed — no change:**

| Claim | Evidence |
|---|---|
| Zero elevation, no shadows | `box-shadow: none` |
| Pill buttons | `border-radius: var(--stoe-radii-full)` = `9999px` |
| Focus = 2px solid outline at 2px offset | `outline-width: 2px; outline-offset: 2px; outline-style: solid` |
| PP Eiko for display only, extremely sparing | `font-family` counts: Inter ×25, ppeiko ×1 |
| Palette as documented in the brand guide | every brand hex present verbatim |

**Corrected:**

| Was | Now | Why |
|---|---|---|
| Images and section fills at radius `0`; "deliberately near-square" | `1.5–12rem` by element and breakpoint (§4.4) | Stø's surfaces are *heavily* rounded — `radius-large-desktop: 12rem`. The near-square reading was wrong, and it was the biggest single error in the document |
| Display tracking −0.01 to −0.02em | `0` | Stø sets no `letter-spacing` anywhere |
| Section rhythm 96px mobile / 160px desktop | `2.5rem` phone, `6rem` desktop (§4.3) | Stø compresses hard on phone rather than scaling down |
| Gutters `1.5rem` / `2rem` | `1.5` / `2` / `4rem` | `--stoe-spacing-margin-desktop: 4rem` |
| `container` 68rem | `62rem` | Stø's `container-md` |
| Motion 150/250ms `ease-out` | `200ms ease-in-out` | Stø's production transition |
| Button min target 44px | min-height 48px | `min-height: 3rem` |

**Knowingly retained departures:** 17px/1.65 body against Stø's 16px/1.5, `42rem` prose measure
against their `48rem`, non-zero tracking on `eyebrow` only, and display leading at 1.05 rather than
their 1.0 (§3.2 — the å/Å ring). Each is justified in place.

Not covered by this pass: how sections are *composed* — image placement, asymmetry, how the hero
distributes across the grid. That is a visual question the CSS cannot answer, and it is a wireframe
concern rather than a token one.

## Appendix — provenance

| Value | Source |
|---|---|
| `ink` `#093d05` | Stø Dark Green, verbatim |
| `moss` `#315e04` | Stø Racing Green, verbatim |
| `sand-light` `#dec3a5` · `sand-warm` `#ba9771` · `sand-dark` `#68543e` | Stø support palette, verbatim |
| `signal` `#fcbc7c` | Stø Signature Green retuned — role and L kept, hue 137°→65°, chroma 0.250→0.110 |
| `signal-deep` `#7d4a07` | New. Same hue at L 0.46 — the lightest value safe in every shadcn role |
| `line` `#93897e` | New. Control boundaries at 3.28:1 |
| `rule` `#e3ddd6` | New. Decorative dividers only |
| `destructive` `#a21a1b` | New. L 0.46 so `text-destructive` clears on `bg-destructive/20` |
| `wash` `#feebd6` | Stø Light Green retuned to match `signal` hue |
| `paper` `#fdf9f6` | New. Warm white |
| Purple `#c09fff` / `#e7daff` | Stø secondary — dropped |
| PP Eiko Medium + Inter | Stø typographic pairing, verbatim |

All contrast figures computed 2026-09-14 against WCAG 2.x relative luminance.
