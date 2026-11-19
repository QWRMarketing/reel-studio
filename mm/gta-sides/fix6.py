p='index.html'; s=open(p,encoding='utf8').read()
rep=[
("""      <div id="table"></div>
      <div id="far"></div>""", """      <div id="table"><div id="far"></div></div>"""),
("  background: #1b1b1e url(./media/concrete034.jpg) 0 0 / 900px; filter: brightness(.34) saturate(.6); }",
 "  background: linear-gradient(rgba(9,9,11,.68), rgba(9,9,11,.68)), url(./media/concrete034.jpg) 0 0 / 900px; }"),
("#far { position: absolute; left: -6690px; top: -11610px; width: 15000px; height: 14100px; transform: translateZ(-3px); --fr: 0;",
 "#far { position: absolute; left: -1650px; top: -150px; width: 15000px; height: 14100px; --fr: 0;"),
]
for a,b in rep:
    assert a in s, 'MISSING: ' + a[:80]
    s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s); print('ok')
