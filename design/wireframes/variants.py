# -*- coding: utf-8 -*-
import io
SHARED = io.open('_font.css', encoding='utf-8').read() + io.open('_shared.css', encoding='utf-8').read()
HEAD = """<!doctype html>
<html lang="nb">
<head>
  <meta charset="utf-8">
  <script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
  <style>
%s
    .wrap{max-width:1280px;margin:0 auto;padding-inline:64px}
    .sec{padding-block:48px}
    .h2{font-size:40px;line-height:1.1}
    .card{background:var(--white);border:1px solid var(--rule);border-radius:48px;padding:24px}
    .inkcard{background:var(--ink);border-radius:48px;padding:32px}
    .tag{position:absolute;top:20px;left:20px;background:var(--ink);color:var(--paper);
      font-size:12px;letter-spacing:.09em;text-transform:uppercase;font-weight:500;
      padding:6px 14px;border-radius:9999px;z-index:9}
    .onink h3{color:var(--paper)} .onink p{color:var(--sand-light)}
    .onink a{color:var(--signal)}
  </style>
</helmet>
<div lang="nb" style="position:relative"><span class="tag">%s</span>%s</div>
</x-dc>
</body>
</html>
"""

NOTICE = """
<div class="wrap" style="padding-top:48px">
  <div style="display:flex;gap:16px;align-items:flex-start;background:var(--wash);border-radius:4px;
       border-left:3px solid var(--signal);padding:24px 28px">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#093d05" stroke-width="1.5"
         stroke-linecap="round" style="flex:none;margin-top:2px" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16.5v.01"/></svg>
    <p><strong style="font-weight:500">Vi ligger i underetasjen, vendt mot jernbanelinjen.</strong>
       Kontoret er ikke en del av Slependen legesenter.</p>
  </div>
</div>"""

DRIFT = """
<section class="sec"><div class="wrap"><div class="card" style="display:flex;flex-direction:column;gap:24px;align-items:flex-start">
  <div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap">
    <span class="eyebrow">Driftsmelding</span><span class="caption num">3. august 2026</span></div>
  <h2 class="title-l">Ordinære åpningstider etter sommerferien</h2>
  <a href="#" style="font-size:15px;font-weight:500">Alle driftsmeldinger &rarr;</a>
</div></div></section>"""

OM = """
<section style="background:var(--muted);padding-block:96px"><div class="wrap"
  style="display:flex;flex-direction:column;gap:24px;align-items:flex-start">
  <span class="eyebrow">Om kontoret</span>
  <h2 class="disp h2" style="max-width:20ch">To hudleger på heltid og en vikar på fredager</h2>
  <p style="max-width:42rem">Bærum Hudlegekontor har to hudleger i full stilling, en vikar på fredager
    og seks helsesekretærer.</p>
</div></section>"""

CARDS = [("Slik får du time","Du trenger henvisning fra lege. Vi vurderer henvisningen før timeavtale settes opp.","Les hvordan"),
         ("Åpningstider","Se åpningstider for konsultasjon, telefontid og lysbehandling.","Se alle tider"),
         ("Veibeskrivelse og parkering","250 meter fra Slependen stasjon. Parkeringen er avgiftsbelagt.","Slik finner du fram")]

def card(c, ink=False):
    cls = 'inkcard onink' if ink else 'card'
    return """
    <div class="%s" style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">
      <h3 class="title-l">%s</h3><p class="body-s" style="color:%s;flex-grow:1">%s</p>
      <a href="#" style="font-size:15px;font-weight:500">%s &rarr;</a>
    </div>""" % (cls, c[0], 'var(--sand-light)' if ink else 'var(--sand-dark)', c[1], c[2])

# V1 — hierarchy inside the three-up: only the primary task goes dark
V1 = NOTICE + DRIFT + """
<section class="sec"><div class="wrap"><h2 class="sr-only">Snarveier</h2>
  <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:24px">%s%s%s</div>
</div></section>""" % (card(CARDS[0], True), card(CARDS[1]), card(CARDS[2])) + OM

# V2 — the whole three-up becomes one ink band, columns split by hairlines
V2 = NOTICE + DRIFT + """
<section style="background:var(--ink);padding-block:96px"><div class="wrap"><h2 class="sr-only">Snarveier</h2>
  <div class="onink" style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:48px">%s</div>
</div></section>""" % ''.join("""
    <div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start;%s">
      <h3 class="title-l">%s</h3><p class="body-s" style="flex-grow:1">%s</p>
      <a href="#" style="font-size:15px;font-weight:500">%s &rarr;</a>
    </div>""" % ('padding-left:48px;border-left:1px solid rgba(253,249,246,.25)' if i else '', c[0], c[1], c[2])
    for i,c in enumerate(CARDS)) + OM

# V3 — one ink slab, the three shortcuts recast as numbered steps
STEPS = [("Henvisning","Fastlegen din sender henvisning til oss."),
         ("Vurdering","Vi vurderer henvisningen før timeavtale settes opp."),
         ("Time","Du får tilbud om time. Prioriterte henvisninger først.")]
V3 = NOTICE + DRIFT + """
<section class="sec"><div class="wrap">
  <div class="onink" style="background:var(--ink);border-radius:96px;padding:64px;
       display:grid;grid-template-columns:.9fr 1.1fr;gap:64px">
    <div style="display:flex;flex-direction:column;gap:24px;align-items:flex-start">
      <span class="eyebrow" style="color:var(--signal)">Slik får du time</span>
      <h2 class="disp h2" style="color:var(--paper);max-width:14ch">Du trenger henvisning fra lege</h2>
      <p class="body-s">Ventetiden er opptil 12 måneder for uprioriterte tilstander.</p>
      <a href="#" class="btn btn-sig" style="margin-top:24px">Les hvordan</a>
    </div>
    <div style="display:flex;flex-direction:column;gap:24px">%s</div>
  </div>
</div></section>""" % ''.join("""
      <div style="display:flex;gap:20px;align-items:flex-start;%s">
        <span class="disp num" style="color:var(--signal);font-size:32px;line-height:1;flex:none;width:40px">%s</span>
        <div style="display:flex;flex-direction:column;gap:4px">
          <h3 class="title-m" style="color:var(--paper)">%s</h3>
          <p class="body-s">%s</p></div>
      </div>""" % ('padding-top:24px;border-top:1px solid rgba(253,249,246,.25)' if i else '', i+1, t, d)
      for i,(t,d) in enumerate(STEPS)) + OM

# V4 — three-up stays light; the dark surface lands on Hudlegene instead
DOCS = [("Ragnar S. Faye","Spesialist i hudsykdommer. Doktorgrad om føflekkreft."),
        ("Anne Marie Loven","Hudspesialist. Tidligere overlege ved Hudavdelingen, Rikshospitalet."),
        ("Olav Rogde Gramstad","Hudspesialist, til stede fredager.")]
V4 = """
<section class="sec"><div class="wrap"><h2 class="sr-only">Snarveier</h2>
  <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:24px">%s%s%s</div>
</div></section>""" % (card(CARDS[0]), card(CARDS[1]), card(CARDS[2])) + """
<section style="background:var(--ink);padding-block:96px"><div class="wrap"
  style="display:flex;flex-direction:column;gap:48px">
  <div style="display:flex;flex-direction:column;gap:24px;align-items:flex-start">
    <span class="eyebrow" style="color:var(--signal)">Hudlegene</span>
    <h2 class="disp h2" style="color:var(--paper)">Hvem du møter</h2></div>
  <div class="onink" style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:32px">%s</div>
</div></section>""" % ''.join("""
    <div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
      <div style="width:100%%;height:280px;border-radius:48px;background:rgba(253,249,246,.15);
           display:flex;align-items:center;justify-content:center;color:var(--sand-light);
           font-size:13px;letter-spacing:.04em;text-transform:uppercase;font-weight:500">Portrett</div>
      <h3 class="title-l">%s</h3><p class="body-s">%s</p>
    </div>""" % d for d in DOCS) + OM

# VariantA was chosen and folded into build.py — not regenerated here.
for name, tag, body in [
  ('VariantB.dc.html','Variant B · Hele seksjonen som mørkt bånd', V2),
  ('VariantC.dc.html','Variant C · Mørk slab med trinn', V3),
  ('VariantD.dc.html','Variant D · Mørk flate på Hudlegene i stedet', V4)]:
    io.open(name,'w',encoding='utf-8').write(HEAD % (SHARED, tag, body))
    print('wrote', name)
