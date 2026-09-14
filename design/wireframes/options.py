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
    .tag{position:absolute;top:20px;left:20px;background:var(--ink);color:var(--paper);
      font-size:12px;letter-spacing:.09em;text-transform:uppercase;font-weight:500;
      padding:6px 14px;border-radius:9999px;z-index:9}
  </style>
</helmet>
<div lang="nb" style="position:relative;padding-block:72px 48px"><span class="tag">%s</span>%s</div>
</x-dc>
</body>
</html>
"""
ICON = ('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#093d05" stroke-width="1.5" '
        'stroke-linecap="round" style="flex:none;margin-top:2px" aria-hidden="true">'
        '<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16.5v.01"/></svg>')
NOTICE_TXT = ('<p><strong style="font-weight:500">Vi ligger i underetasjen, vendt mot jernbanelinjen.</strong> '
              'Kontoret er ikke en del av Slependen legesenter.</p>')

def notice(fill='var(--wash)', border='3px solid var(--signal)'):
    return """
<div class="wrap" style="margin-bottom:48px">
  <div style="display:flex;gap:16px;align-items:flex-start;background:%s;border-radius:4px;
       border-left:%s;padding:24px 28px">%s%s</div>
</div>""" % (fill, border, ICON, NOTICE_TXT)

def drift_body(link_col='var(--signal-deep)', eyebrow='var(--sand-dark)'):
    return """
    <div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap">
      <span class="eyebrow" style="color:%s">Driftsmelding</span>
      <span class="caption num" style="color:%s">3. august 2026</span></div>
    <h2 class="title-l">Ordinære åpningstider etter sommerferien</h2>
    <p style="max-width:42rem">Kontoret følger ordinære åpningstider fra og med 3. august. Vi holder
      stengt på alle helligdager og offentlige høytidsdager.</p>
    <a href="#" style="font-size:15px;font-weight:500;color:%s">Alle driftsmeldinger &rarr;</a>""" % (eyebrow, eyebrow, link_col)

CARDS = [("Slik får du time","Du trenger henvisning fra lege. Vi vurderer henvisningen før timeavtale settes opp.","Les hvordan",True),
         ("Åpningstider","Se åpningstider for konsultasjon, telefontid og lysbehandling.","Se alle tider",False),
         ("Veibeskrivelse og parkering","250 meter fra Slependen stasjon. Parkeringen er avgiftsbelagt.","Slik finner du fram",False)]
def shortcuts(rule_above=False):
    cards=''.join("""
    <div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start;border-radius:48px;
         padding:24px;background:%s;%s">
      <h3 class="title-l" style="color:%s">%s</h3>
      <p class="body-s" style="color:%s;flex-grow:1">%s</p>
      <a href="#" style="font-size:15px;font-weight:500;color:%s">%s &rarr;</a>
    </div>""" % ('var(--ink)' if ink else 'var(--white)', '' if ink else 'border:1px solid var(--rule)',
                 'var(--paper)' if ink else 'var(--ink)', t,
                 'var(--sand-light)' if ink else 'var(--sand-dark)', d,
                 'var(--signal)' if ink else 'var(--signal-deep)', l)
      for t,d,l,ink in CARDS)
    rule = '<div class="wrap"><hr style="border:0;border-top:1px solid var(--rule);margin:0 0 48px"></div>' if rule_above else ''
    return rule + """
<section style="padding-block:48px"><div class="wrap">
  <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:24px">%s</div>
</div></section>""" % cards

# O1 — no new colour at all: air plus the documented hairline
O1 = notice() + """
<section style="padding-block:0 48px"><div class="wrap"><div class="card"
  style="background:var(--white);border:1px solid var(--rule);border-radius:48px;padding:32px;
  display:flex;flex-direction:column;gap:24px;align-items:flex-start">%s</div></div></section>""" % drift_body() + shortcuts(rule_above=True)

# O2 — inverted: the notice goes plain, the tint moves to the updates band
O2 = notice(fill='var(--white)', border='3px solid var(--signal)') + """
<section style="background:var(--wash);padding-block:64px"><div class="wrap"
  style="display:flex;flex-direction:column;gap:24px;align-items:flex-start">%s</div></section>""" % drift_body() + shortcuts()

# O3 — outline only: distinct by edge, not fill
O3 = notice() + """
<section style="padding-block:0 48px"><div class="wrap"><div
  style="border:1px solid var(--line);border-radius:48px;padding:32px;
  display:flex;flex-direction:column;gap:24px;align-items:flex-start">%s</div></div></section>""" % drift_body() + shortcuts()

# O4 — quiet full-bleed band; the shape separates, not the tint
O4 = notice() + """
<section style="background:var(--muted);padding-block:64px"><div class="wrap"
  style="display:flex;flex-direction:column;gap:24px;align-items:flex-start">%s</div></section>""" % drift_body() + shortcuts()

for name, tag, body in [
  ('OptA.dc.html','Alt. 1 · Luft og linje — ingen ny farge', O1),
  ('OptB.dc.html','Alt. 2 · Omvendt — tinten flyttes til meldingen', O2),
  ('OptC.dc.html','Alt. 3 · Kontur — skilles av kant, ikke flate', O3),
  ('OptD.dc.html','Alt. 4 · Rolig bånd — muted, full bredde', O4)]:
    io.open(name,'w',encoding='utf-8').write(HEAD % (SHARED, tag, body))
    print('wrote', name)
