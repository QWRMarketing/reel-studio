p='index.html'; s=open(p,encoding='utf8').read()
rep=[
# slam shake lives on the phrase box, not on the word (two tweens on one word's x broke the timeline)
("""      M.kf(w, 'x', [[at + 4, 0], [at + 5, 10], [at + 6, -6], [at + 8, 0, 'softLand']]);""",
 """      M.kf(box, 'x', [[0, 0], [at + 4, 0], [at + 5, 14], [at + 6, -9], [at + 8, 0, 'softLand']]);"""),
("M.kf('#cam', 'scaleZ', ZOOM.concat(back));   // zoom the depth too, or a wide pull puts the far map behind the lens\n", ""),
# far field and table mostly BEHIND the grid (a plane reaching towards the lens gets clipped at wide zoom)
("#far { position: absolute; left: -6690px; top: -7110px; width: 15000px; height: 15000px; transform: translateZ(-3px); --fi: 41;",
 "#far { position: absolute; left: -6690px; top: -11610px; width: 15000px; height: 14100px; transform: translateZ(-3px); --fr: 0;"),
("  clip-path: inset(calc(var(--fi) * 1%)); }",
 "  clip-path: inset(calc(10800px * (1 - var(--fr))) calc(6300px * (1 - var(--fr))) calc(600px * (1 - var(--fr))) calc(6300px * (1 - var(--fr)))); }"),
("#table { position: absolute; left: -5040px; top: -5460px; width: 12000px; height: 12000px;",
 "#table { position: absolute; left: -5040px; top: -11460px; width: 12000px; height: 14000px;"),
("#stage { perspective: 2400px;", "#stage { perspective: 3200px;"),
("const farK = [[0, 41], [F.if - 1, 41]];", "const farK = [[0, 0], [F.if - 1, 0]];"),
("for (let v = 41, f = F.if; f <= F.big + 4; f += 2) { const nv = Math.max(0, +(v - 4.6).toFixed(2)); farK.push([f, v], [f, nv]); v = nv; }",
 "for (let v = 0, f = F.if; f <= F.big + 4; f += 2) { const nv = Math.min(1, +(v + 0.125).toFixed(3)); farK.push([f, v], [f, nv]); v = nv; }"),
("M.kf('#far', '--fi', farK.map(([f, v]) => [f, v]), { fmt: (v) => String(v) });", "M.kf('#far', '--fr', farK.map(([f, v]) => [f, v]), { fmt: (v) => String(v) });"),
# no GPU print next to the dive tile; every standee leaves while the camera dives
("const free = tiles.filter((T) => !T.isT &&", "const free = tiles.filter((T) => !T.isT && Math.hypot(T.i - TARGET[0], T.j - TARGET[1]) > 1.5 &&"),
("/* billboards always face the camera: undo the board's tilt */",
 "/* billboards always face the camera: undo the board's tilt; they all leave mid-dive */\nfor (const b of bbs) M.hide(b, F.will + 2);\nfor (const m of document.querySelectorAll('.marker,.glow,.shadow')) M.hide(m, F.will + 2);"),
# readable lines over the busy board
("phrase([[23, 'M'], [24, 'M'], [25, 'M'], [26, 'M'], [27, 'M'], [28, 'M']], { x: 960, y: 120, until: F.real });",
 "phrase([[23, 'M'], [24, 'M'], [25, 'M'], [26, 'M'], [27, 'M'], [28, 'M']], { x: 960, y: 120, until: F.real, scrim: [1500, 330] });"),
("phrase([[33, 'M'], [34, 'M'], [35, 'M']], { x: 480, y: 130, until: F.wont });", "phrase([[33, 'M'], [34, 'M'], [35, 'M']], { x: 480, y: 130, until: F.wont, scrim: [900, 280] });"),
]
for a,b in rep:
    assert a in s, 'MISSING: ' + a[:80]
    s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s); print('ok')
