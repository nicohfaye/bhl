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
    .h1{font-size:64px;line-height:1.05}
    .tag{position:absolute;top:20px;left:20px;background:var(--ink);color:var(--paper);
      font-size:12px;letter-spacing:.09em;text-transform:uppercase;font-weight:500;
      padding:6px 14px;border-radius:9999px}
  </style>
</helmet>
%s
</x-dc>
</body>
</html>
"""
HEADER = """
<header style="background:var(--white);border-bottom:1px solid var(--rule)">
  <div class="wrap" style="display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:76px">
    <span class="disp" style="font-size:21px">Bærum Hudlegekontor</span>
    <div style="display:flex;align-items:center;gap:20px">
      <nav style="display:flex;gap:28px;align-items:center">
        <a href="#" style="text-decoration:none;color:var(--ink);font-size:15px;font-weight:500;padding-bottom:4px;border-bottom:2px solid var(--signal)">Forside</a>
        <a href="#" style="text-decoration:none;color:var(--ink);font-size:15px;font-weight:500">Behandlinger</a>
        <a href="#" style="text-decoration:none;color:var(--ink);font-size:15px;font-weight:500">Slik får du time</a>
        <a href="#" style="text-decoration:none;color:var(--ink);font-size:15px;font-weight:500">Hudlegene</a>
        <a href="#" style="text-decoration:none;color:var(--ink);font-size:15px;font-weight:500">Kontakt</a>
      </nav>
    </div>
  </div>
</header>"""

EYE  = '<span class="eyebrow">Hudlege på Slependen</span>'
H1   = '<h1 class="disp h1" style="text-wrap:balance;max-width:%sch">Spesialist i hudsykdommer</h1>'
LEAD = ('<p class="lead" style="max-width:%s">Vi utreder og behandler hudsykdommer for pasienter som er henvist '
        'fra lege. Kontoret har driftsavtale med trygdesystemet og Helse Sør-Øst.</p>')
BTNS = """<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px">
        <a href="#" class="btn btn-sig">Slik får du time</a>
        <a href="tel:+4767835000" class="btn btn-out num">Ring 67 83 50 00</a></div>"""
TID  = ('<p class="caption num" style="max-width:38rem">Telefontid man, ons og tor 09:00&#8211;11:30 og '
        '16:30&#8211;18:30 &middot; tir 09:00&#8211;11:30 &middot; fre 09:00&#8211;12:00</p>')

A = HEADER + """
<div style="position:relative"><span class="tag">Retning A &middot; Asymmetrisk deling</span>
<main><section style="padding-block:96px">
  <div class="wrap" style="display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:center">
    <div style="display:flex;flex-direction:column;align-items:flex-start;gap:24px">
      %s %s %s %s %s
    </div>
    <div class="ph" style="height:480px;border-radius:96px">Foto — fasade / venterom</div>
  </div>
</section></main></div>""" % (EYE, H1 % 14, LEAD % '42rem', BTNS, TID)

B = HEADER + """
<div style="position:relative"><span class="tag">Retning B &middot; Bildeslab med solid panel</span>
<main><section style="padding-block:48px 112px">
  <style>.onink .btn-out{color:var(--paper);border-color:var(--line)}</style>
  <div class="wrap" style="position:relative">
    <div class="ph" style="height:520px;border-radius:96px">Foto &mdash; fasade / venterom</div>
    <div style="position:absolute;left:0;bottom:-64px;max-width:660px;background:var(--ink);
         border-radius:48px;padding:48px">
      <div class="onink" style="display:flex;flex-direction:column;align-items:flex-start;gap:24px">
        <span class="eyebrow" style="color:var(--signal)">Hudlege p&aring; Slependen</span>
        <h1 class="disp" style="color:var(--paper);text-wrap:balance;font-size:52px;line-height:1.05">Spesialist i hudsykdommer</h1>
        <p class="lead" style="color:var(--paper)">Vi utreder og behandler hudsykdommer for pasienter som er
          henvist fra lege.</p>
        %s
      </div>
    </div>
  </div>
</section></main></div>""" % BTNS

C = HEADER + """
<div style="position:relative"><span class="tag">Retning C &middot; Typografidrevet, bilde under</span>
<main><section style="padding-block:96px 48px">
  <div class="wrap" style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:24px">
    %s
    <h1 class="disp" style="font-size:64px;line-height:1.05;text-wrap:balance;max-width:16ch">Spesialist i hudsykdommer</h1>
    <p class="lead" style="max-width:34rem">Vi utreder og behandler hudsykdommer for pasienter som er henvist fra lege.
      Kontoret har driftsavtale med trygdesystemet og Helse Sør-Øst.</p>
    %s %s
  </div>
</section>
<div class="wrap" style="padding-bottom:64px">
  <div class="ph" style="height:340px;border-radius:96px">Foto — fasade, full bredde</div>
</div></main></div>""" % (EYE, BTNS, TID)

# HeroA was chosen and folded into build.py — not regenerated here.
for name, body in [('HeroB.dc.html',B),('HeroC.dc.html',C)]:
    io.open(name,'w',encoding='utf-8').write(HEAD % (SHARED, body))
    print('wrote', name)
