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
%s
  </style>
</helmet>
%s
</x-dc>
</body>
</html>
"""

V = {
 'desktop': dict(gut=64, maxw=1280, gap=96, rImg=96, rCard=48, rBase=4,
                 h1=64, h2=40, gMed=48, gSm=24, gBtn=48,
                 heroCols='1.15fr .85fr', up3=3, tiles=4, docs=3, foot=4, fullnav=True, tileDesc=True),
 'tablet':  dict(gut=32, maxw=768,  gap=40, rImg=96, rCard=48, rBase=4,
                 h1=46, h2=28, gMed=48, gSm=24, gBtn=48,
                 heroCols='1fr',          up3=3, tiles=3, docs=3, foot=2, fullnav=False, tileDesc=True),
 'mobile':  dict(gut=24, maxw=390,  gap=40, rImg=48, rCard=24, rBase=4,
                 h1=44, h2=28, gMed=32, gSm=12, gBtn=24,
                 heroCols='1fr',          up3=1, tiles=2, docs=1, foot=1, fullnav=False, tileDesc=False),
}

TREATMENTS = [("Eksem","Utredning, allergitesting, behandling og lysbehandling (UVB-TL01)",False),
 ("Leggsår","Sårstell og veiledning",False),
 ("Psoriasis","",False),
 ("Hudkreft","Basalcellecarcinom &#8212; kirurgi, fotodynamisk terapi og cryobehandling. "
             "Plateepitelcarcinom. Melanom",True),
 ("Tumores i hud","",False),
 ("Tumores i underhud / lipomer","",False),
 ("Føflekker","Undersøkelse og dermoskopi",False),
 ("Andre hudsykdommer","Diagnostikk og småkirurgi. Vortebehandling og fjerning av "
                       "seborrhoiske vorter/talgvorter",False)]

DOCS = [("Ragnar S. Faye","Spesialist i hudsykdommer. Doktorgrad om føflekkreft. Medlem av Den norske legeforening."),
 ("Anne Marie Loven","Hudspesialist. Tidligere overlege ved Hudavdelingen, Rikshospitalet."),
 ("Olav Rogde Gramstad","Hudspesialist, til stede fredager. Utdannet ved Hudavdelingen, Rikshospitalet.")]

def css(v):
    v = dict(v, half=v['gap']//2)
    return """
    .wrap{max-width:%(maxw)spx;margin:0 auto;padding-inline:%(gut)spx}
    .sec{padding-block:%(half)spx}
    .sec-fill{padding-block:%(gap)spx}
    .h1{font-size:%(h1)spx;line-height:1.05}
    .h2{font-size:%(h2)spx;line-height:1.1}
    .card{background:var(--white);border:1px solid var(--rule);border-radius:%(rCard)spx;padding:24px}
    """ % v

def header(v):
    nav = ''
    if v['fullnav']:
        items = [("Forside",True),("Behandlinger",False),("Slik får du time",False),("Hudlegene",False),("Kontakt",False)]
        links = ''.join(
          '<a href="#"%s style="text-decoration:none;color:var(--ink);font-size:15px;font-weight:500;'
          'display:inline-flex;align-items:center;min-height:44px;padding-bottom:4px;%s">%s</a>' % (' aria-current="page"' if act else '',
                                             'border-bottom:2px solid var(--signal);font-weight:600' if act else '', t)
          for t,act in items)
        nav = '<nav style="display:flex;gap:24px;align-items:center">%s</nav>' % links
    else:
        nav = ('<nav><button aria-label="Meny" aria-expanded="false" aria-controls="hovedmeny" '
               'style="display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;'
               'background:none;border:0;width:44px;height:44px;padding:0;cursor:pointer">'
               + '<span style="display:block;width:22px;height:1.5px;background:var(--ink)"></span>'*3
               + '</button></nav>')
    return """
<header style="position:sticky;top:0;background:var(--white);border-bottom:1px solid var(--rule);z-index:5">
  <div class="wrap" style="display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:72px">
    <span class="disp" style="font-size:%(wm)spx;line-height:1.1;min-width:0">Bærum Hudlegekontor</span>
    <div style="display:flex;align-items:center;gap:%(hg)spx;flex:none">
      %(nav)s
    </div>
  </div>
</header>""" % dict(nav=nav, wm=21 if v['fullnav'] else 18, hg=24 if v['fullnav'] else 12)

def hero(v, variant):
    img = ('<div class="ph" style="height:%spx;border-radius:%spx">Foto — fasade / venterom</div>'
           % (520 if variant=='desktop' else (300 if variant=='tablet' else 220), v['rImg']))
    v = dict(v, gBtnExtra=v['gBtn']-v['gSm'])
    txt = """
      <div style="display:flex;flex-direction:column;align-items:flex-start;gap:%(gSm)spx">
        <span class="eyebrow">Bærum Hudlegekontor &middot; Slependen</span>
        <h1 class="disp h1" style="text-wrap:balance;max-width:14ch">Spesialist i hudsykdommer</h1>
        <p class="lead" style="max-width:42rem">Vi utreder og behandler hudsykdommer for pasienter som er henvist fra lege.
          Kontoret har driftsavtale med trygdesystemet og Helse Sør-Øst.</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:%(gBtnExtra)spx">
          <a href="#" class="btn btn-sig">Slik får du time</a>
          <a href="tel:+4767835000" class="btn btn-out num">Ring 67 83 50 00</a>
        </div>
        <p class="body-s num" style="max-width:38rem">Telefontid man., ons. og tor. 09:00&#8211;11:30 og 16:30&#8211;18:30 &middot;
          tir. 09:00&#8211;11:30 &middot; fre. 09:00&#8211;12:00</p>
        <p class="body-s" style="max-width:38rem;color:var(--sand-dark)">Avbestilling senest 48 timer f&oslash;r
          timen &#8211; p&aring; telefon, eller som melding via <a href="#">Helsenorge</a>.</p>
      </div>""" % v
    order = txt + img
    return """
<section class="sec">
  <div class="wrap" style="display:grid;grid-template-columns:%s;gap:%spx;align-items:center">%s</div>
</section>""" % (v['heroCols'], v['gMed'], order)

def notice(v):
    return """
<div class="wrap" style="margin-bottom:%(half)spx">
  <div style="display:flex;gap:16px;align-items:flex-start;background:var(--white);border-radius:4px;
       border-left:3px solid var(--signal);padding:24px">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
         stroke-linecap="round" style="flex:none;margin-top:2px" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16.5v.01"/></svg>
    <p><strong style="font-weight:500">Vi ligger i underetasjen, vendt mot jernbanelinjen.</strong>
       Kontoret er ikke en del av Slependen legesenter.</p>
  </div>
</div>""" % dict(half=v['gap']//2)

def threeup(v):
    cards = [("Slik får du time","Du trenger henvisning fra lege. Ventetiden er opptil 12 måneder for uprioriterte tilstander.","Les hvordan"),
             ("Åpningstider","Se åpningstider for konsultasjon, telefontid og lysbehandling.","Se alle tider"),
             ("Veibeskrivelse og parkering","250 meter fra Slependen stasjon. Parkeringen er avgiftsbelagt.","Slik finner du fram")]
    def one(c, ink):
        return """
    <div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start;
         border-radius:%spx;padding:24px;background:%s;%s">
      <h3 class="title-l" style="color:%s">%s</h3>
      <p class="body-s" style="color:%s;flex-grow:1">%s</p>
      <a href="#" style="font-size:15px;font-weight:500;color:%s">%s &rarr;</a>
    </div>""" % (v['rCard'],
                 'var(--ink)' if ink else 'var(--white)',
                 '' if ink else 'border:1px solid var(--rule)',
                 'var(--paper)' if ink else 'var(--ink)', c[0],
                 'var(--sand-light)' if ink else 'var(--sand-dark)', c[1],
                 'var(--signal)' if ink else 'var(--signal-deep)', c[2])
    html = one(cards[0], True) + one(cards[1], False) + one(cards[2], False)
    return """
<section class="sec"><div class="wrap"><h2 class="sr-only">Snarveier</h2>
  <div style="display:grid;grid-template-columns:repeat(%s, minmax(0, 1fr));gap:24px">%s</div></div></section>""" % (v['up3'], html)

def om(v):
    return """
<section class="sec-fill" style="background:var(--muted)">
  <div class="wrap" style="display:flex;flex-direction:column;gap:%(gSm)spx;align-items:flex-start">
    <span class="eyebrow">Om kontoret</span>
    <h2 class="disp h2" style="max-width:20ch;text-wrap:balance">To hudleger på heltid og en vikar på fredager</h2>
    <p style="max-width:42rem">Bærum Hudlegekontor har to hudleger i full stilling, en vikar på fredager og seks
      helsesekretærer som utfører allergitesting, lysbehandling, leggsårbehandling,
      vortebehandling og assisterer ved kirurgi. Kontoret har driftsavtale med trygdesystemet og
      Helse Sør-Øst, slik at du betaler vanlig egenandel.
      Tilbudet fra Sandvika Bad ble fusjonert inn i kontoret ved årsskiftet 2022/23.</p>
  </div>
</section>""" % v

def behandlinger(v):
    tiles=''
    for name,desc,pri in TREATMENTS:
        chip = '<span class="chip">Prioritert</span>' if pri else ''
        body = ('<p class="caption" style="line-height:1.5">%s</p>' % desc) if (desc and v['tileDesc']) else ''
        tiles += """
      <div class="card" style="display:flex;flex-direction:column;gap:12px;align-items:flex-start;max-width:100%%;padding:%s">
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><h3 class="title-m">%s</h3>%s</div>
        %s
      </div>""" % ('24px' if v['tileDesc'] else '16px 20px', name, chip, body)
    return """
<section class="sec">
  <div class="wrap" style="display:flex;flex-direction:column;gap:%spx">
    <div style="display:flex;flex-direction:column;gap:%spx;align-items:flex-start">
      <span class="eyebrow">Behandlinger</span>
      <h2 class="disp h2" style="text-wrap:balance">Hva vi utreder og behandler</h2>
    </div>
    <div style="%s;gap:16px">%s</div>
    <div style="display:flex;flex-wrap:wrap;gap:%spx;align-items:center;justify-content:space-between">
      <p class="caption" style="max-width:42rem">Pasienter henvist ved mistanke om hudkreft og oppfølging etter
        føflekkreft prioriteres.</p>
      <a href="#" style="font-size:15px;font-weight:500;white-space:nowrap">Alle behandlinger &rarr;</a>
    </div>
  </div>
</section>""" % (v['gMed'], v['gSm'],
                  ('display:grid;grid-template-columns:repeat(%s, minmax(0, 1fr))' % v['tiles'])
                  if v['tileDesc'] else 'display:flex;flex-wrap:wrap',
                  tiles, v['gSm'])

def leger(v):
    cards=''
    for name,cred in DOCS:
        cards += """
      <div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
        <div class="ph" style="width:100%%;height:300px;border-radius:%spx">Portrett</div>
        <h3 class="title-l">%s</h3><p class="body-s" style="color:var(--sand-dark)">%s</p>
      </div>""" % (v['rCard'], name, cred)
    return """
<section class="sec-fill" style="background:var(--muted)">
  <div class="wrap" style="display:flex;flex-direction:column;gap:%spx">
    <div style="display:flex;flex-direction:column;gap:%spx;align-items:flex-start">
      <span class="eyebrow">Hudlegene</span><h2 class="disp h2" style="text-wrap:balance">Hvem du møter</h2></div>
    <a href="#" style="font-size:15px;font-weight:500;align-self:flex-start">Mer om hudlegene &rarr;</a>
    <div style="display:grid;grid-template-columns:repeat(%s, minmax(0, 1fr));gap:32px">%s</div>
  </div>
</section>""" % (v['gMed'], v['gSm'], v['docs'], cards)

def drift(v):
    return """
<section class="sec-fill" style="background:var(--wash)">
  <div class="wrap" style="display:flex;flex-direction:column;gap:%(gSm)spx;align-items:flex-start">
    <div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap">
      <span class="eyebrow">Driftsmelding</span>
      <span class="caption num">3. august 2026</span></div>
    <h2 class="title-l">Ordinære åpningstider etter sommerferien</h2>
    <p style="max-width:42rem">Kontoret følger ordinære åpningstider fra og med 3. august.</p>
    <a href="#" style="font-size:15px;font-weight:500">Alle driftsmeldinger &rarr;</a>
  </div>
</section>""" % v

def footer(v):
    cols = [("Kontakt","Slependveien 48<br>1341 Slependen<br><span class='num'>67 83 50 00</span><br>"
                       "<a href='#' style='color:var(--sand-light)'>Kart og veibeskrivelse</a>"),
            ("Telefontid","<span class='num'>man., ons. og tor. 09:00&#8211;11:30<br>"
                          "og 16:30&#8211;18:30<br>"
                          "tir. 09:00&#8211;11:30<br>fre. 09:00&#8211;12:00</span>"),
            ("Lysbehandling","<span class='num'>man., ons. og tor. 08:00&#8211;19:00<br>"
                             "tir. 08:00&#8211;15:45<br>fre. 08:00&#8211;14:45</span>"),
            ("Sider","Behandlinger<br>Slik får du time<br>Hudlegene<br>Kontakt<br>"
                     "Driftsmeldinger<br>Personvern")]
    html=''.join("""
      <div style="display:flex;flex-direction:column;gap:12px">
        <span class="eyebrow" style="color:var(--sand-light)">%s</span>
        <p class="body-s" style="color:var(--paper)">%s</p>
      </div>""" % c for c in cols)
    return """
<footer style="background:var(--ink);color:var(--paper);padding-block:%spx">
  <div class="wrap" style="display:flex;flex-direction:column;gap:40px">
    <div style="display:grid;grid-template-columns:repeat(%s, minmax(0, 1fr));gap:32px">%s</div>
    <p class="caption" style="color:var(--sand-warm)">Bærum Hudlegekontor &middot; Pasienter mottas etter henvisning fra lege</p>
  </div>
</footer>""" % (v['gap'] if v['gap']<96 else 96, v['foot'], html)

def build(variant):
    v=V[variant]
    body = ('<div lang="nb">'
            + '<a class="skip" href="#innhold">Hopp til innhold</a>'
            + header(v)
            + '<main id="innhold" tabindex="-1">'
            + hero(v,variant)+notice(v)+drift(v)+threeup(v)+om(v)+behandlinger(v)+leger(v)
            + '</main>' + footer(v) + '</div>')
    return HEAD % (SHARED, css(v), body)

for variant,fn in [('desktop','Main.dc.html'),('tablet','Tablet.dc.html'),('mobile','Mobile.dc.html')]:
    io.open(fn,'w',encoding='utf-8').write(build(variant))
    print('wrote',fn)
