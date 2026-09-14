# Forside wireframes

Milestone 2. Source for the published design canvas. Requirements live in
[../../SPECS.md](../../SPECS.md); the visual system in [../../DESIGN.md](../../DESIGN.md).

## What is tracked, and what is not

The artboards are **build output, not source**. They are generated, and each one embeds
PP Eiko Medium as a base64 `@font-face` data URI — so committing them would commit the
font. PP Eiko is licensed for desktop design work only until a Pangram Pangram commercial
webfont licence is bought (DESIGN.md §9 item 2), so everything carrying those bytes is
gitignored.

| Tracked | Generated — gitignored |
|---|---|
| `build.py`, `hero.py`, `variants.py`, `options.py`, `hudlegene.py` | `Main.dc.html`, `Tablet.dc.html`, `Mobile.dc.html` |
| `_shared.css` | `HeroB/C.dc.html`, `VariantB/C/D.dc.html` |
| `canvas.json` | `_font.css`, `ppeiko-medium.woff2` |
| this README, `.gitignore` | `baerum-hudlegekontor-forside.html` (~2.4 MB) |

## Rebuilding

Requires `~/Library/Fonts/ppeiko-medium.otf` plus `fontTools` and `brotli`.

```sh
# 1. subset the font and regenerate the embedded @font-face
pyftsubset ~/Library/Fonts/ppeiko-medium.otf \
  --output-file=ppeiko-medium.woff2 --flavor=woff2 \
  --unicodes="U+0020-007E,U+00A0-00FF,U+2010-2027,U+20AC" \
  --layout-features="kern,liga,calt" --no-hinting --desubroutinize
python3 -c "import base64;b=base64.b64encode(open('ppeiko-medium.woff2','rb').read()).decode();open('_font.css','w').write(\"@font-face{font-family:'PP Eiko';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:500;font-style:normal;font-display:block;}\" % b)"

# 2. build the artboards
python3 build.py      # Main / Tablet / Mobile — the deliverable
python3 hero.py       # HeroB, HeroC — archived directions
python3 variants.py   # VariantB, C, D — archived dark-surface placements
```

`options.py` and `hudlegene.py` are **archived explorations**; their outputs are not part
of the canvas. Both are kept so the rejected alternatives can be regenerated — the
reasoning for each rejection is recorded in DESIGN.md §6.

## The generators

- **`build.py`** — the deliverable. One source, three breakpoints (1440 / 768 / 390),
  driven by the `V` dict of per-breakpoint metrics.
- **`hero.py`** — hero compositions B and C. A was chosen and folded into `build.py`.
- **`variants.py`** — dark-surface placements B, C and D. A was chosen and folded in.
- **`options.py`** — four ways to separate the driftsmelding zone. Option 2 ("Omvendt")
  was chosen and folded in.
- **`hudlegene.py`** — four surfaces for the Hudlegene band. All four were rejected; the
  section stays on `muted`.

