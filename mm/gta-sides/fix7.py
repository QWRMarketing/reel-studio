p='index.html'; s=open(p,encoding='utf8').read()
rep=[
("""      <div id="table"><div id="far"></div></div>""", ""),
("const map = $('#map');", """const map = $('#map');
/* ground in chunks (one huge 3D layer gets half-culled by Chrome at wide angles): dark concrete table, then the far map */
for (let n = -6; n <= 1; n++) for (let m = -3; m <= 2; m++)
  el(map, 'chunk', `left:${960 + m * 2000}px;top:${540 + n * 2000}px;width:2000px;height:2000px;transform:translateZ(-6px);background:linear-gradient(rgba(9,9,11,.68),rgba(9,9,11,.68)),url(./media/concrete034.jpg) ${-m * 200}px ${-n * 200}px / 900px`);
const farChunks = [];
for (let n = -8; n <= 1; n++) for (let m = -5; m <= 5; m++) {
  const c = el(map, 'chunk', `left:${960 + m * 1500 - 750}px;top:${540 + n * 1500 - 750}px;width:1500px;height:1500px;transform:translateZ(-3px);background:linear-gradient(rgba(255,47,138,.16),rgba(255,47,138,.16)),url(./media/mosaic_dc.jpg) ${-(((m + 10) * 1500) % 7500)}px ${-(((n + 10) * 1500) % 7500)}px / 7500px 7500px`);
  farChunks.push({ c, d: Math.max(Math.abs(m), Math.abs(n)) });
}"""),
("""const farK = [[0, 0], [F.if - 1, 0]];
for (let v = 0, f = F.if; f <= F.big + 4; f += 2) { const nv = Math.min(1, +(v + 0.125).toFixed(3)); farK.push([f, v], [f, nv]); v = nv; }
M.kf('#far', '--fr', farK.map(([f, v]) => [f, v]), { fmt: (v) => String(v) });
M.hide('#far', 0); M.show('#far', F.if);""",
"""for (const { c, d } of farChunks) { M.hide(c, 0); M.show(c, F.if + Math.max(0, d - 1) * 2); }"""),
]
for a,b in rep:
    assert a in s, 'MISSING: ' + a[:80]
    s=s.replace(a,b)
s=s.replace(".tw { position: absolute;", ".chunk { position: absolute; }\n.tw { position: absolute;")
open(p,'w',encoding='utf8').write(s); print('ok')
