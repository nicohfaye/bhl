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
    .h2{font-size:40px;line-height:1.1}
    .tag{position:absolute;top:20px;left:20px;background:var(--ink);color:var(--paper);
      font-size:12px;letter-spacing:.09em;text-transform:uppercase;font-weight:500;
      padding:6px 14px;border-radius:9999px;z-index:9}
  </style>
</helmet>
<div lang="nb" style="position:relative;padding-top:72px"><span class="tag">%s</span>%s</div>
</x-dc>
</body>
</html>
"""
DOCS = [("Ragnar S. Faye","Spesialist i hudsykdommer. Doktorgrad om føflekkreft."),
        ("Anne Marie Loven","Hudspesialist. Tidligere overlege ved Hudavdelingen, Rikshospitalet."),
        ("Olav Rogde Gramstad","Hudspesialist, til stede fredager.")]

ABOVE = """
<section style="padding-block:48px"><div class="wrap" style="display:flex;flex-direction:column;gap:24px">
  <div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">
    <span class="eyebrow">Behandlinger</span><h2 class="disp h2">Hva vi utreder og behandler</h2></div>
  <div style="display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:16px">%s</div>
</div></section>""" % ''.join("""
    <div class="card" style="padding:24px"><h3 class="title-m">%s</h3></div>""" % t
    for t in ["Eksem","Leggsår","Psoriasis","Hudkreft"])

BELOW = """
<footer style="background:var(--ink);color:var(--paper);padding-block:64px"><div class="wrap">
  <span class="eyebrow" style="color:var(--sand-light)">Kontakt</span>
  <p class="body-s num" style="color:var(--paper);opacity:.85;margin-top:10px">Slependveien 48, 1341 Slependen · 67 83 50 00</p>
</div></footer>"""

def section(bg, ph_bg, ph_fg, eyebrow, head, name, body, link):
    cards=''.join("""
    <div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
      <div style="width:100%%;height:280px;border-radius:48px;background:%s;display:flex;
           align-items:center;justify-content:center;color:%s;font-size:13px;letter-spacing:.04em;
           text-transform:uppercase;font-weight:500">Portrett</div>
      <h3 class="title-l" style="color:%s">%s</h3>
      <p class="body-s" style="color:%s">%s</p>
    </div>""" % (ph_bg, ph_fg, name, n, body, c) for n,c in DOCS)
    return """
<section style="background:%s;padding-block:96px"><div class="wrap"
  style="display:flex;flex-direction:column;gap:48px">
  <div style="display:flex;flex-direction:column;gap:24px;align-items:flex-start">
    <span class="eyebrow" style="color:%s">Hudlegene</span>
    <h2 class="disp h2" style="color:%s">Hvem du møter</h2>
    <a href="#" style="font-size:15px;font-weight:500;color:%s">Mer om hudlegene &rarr;</a></div>
  <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:32px">%s</div>
</div></section>""" % (bg, eyebrow, head, link, cards)

# A — sand-light: warm and skin-adjacent. Only ink and moss carry body text here.
A = ABOVE + section('var(--sand-light)','var(--white)','var(--sand-dark)',
                    'var(--moss)','var(--ink)','var(--ink)','var(--moss)','var(--ink)') + BELOW
# B — sand-warm: the strongest light step (2.59:1), but ink is the ONLY text that passes
B = ABOVE + section('var(--sand-warm)','var(--white)','var(--sand-dark)',
                    'var(--ink)','var(--ink)','var(--ink)','var(--ink)','var(--ink)') + BELOW
# C — moss: a second green surface. Reads strongly, but see §2.4.
C = ABOVE + section('var(--moss)','rgba(253,249,246,.15)','var(--sand-light)',
                    'var(--signal)','var(--paper)','var(--paper)','var(--sand-light)','var(--signal)') + BELOW
# D — ink here, shortcuts revert to white: the dark surface MOVES rather than multiplies
D = ABOVE + section('var(--ink)','rgba(253,249,246,.15)','var(--sand-light)',
                    'var(--signal)','var(--paper)','var(--paper)','var(--sand-light)','var(--signal)') + BELOW

for n,t,b in [('HudA.dc.html','Alt. A · sand-light', A),
              ('HudB.dc.html','Alt. B · sand-warm', B),
              ('HudC.dc.html','Alt. C · moss', C),
              ('HudD.dc.html','Alt. D · ink — flyttet, ikke lagt til', D)]:
    io.open(n,'w',encoding='utf-8').write(HEAD % (SHARED, t, b)); print('wrote', n)
