p='index.html'; s=open(p,encoding='utf8').read()
rep=[
# B1 framing: tile 0 sits in the lit left half
("[0, 290, 0], [F.make, 290, 0]", "[0, -290, 0], [F.make, -290, 0]"),
# founders spread out, flat name labels on the ground
("""  { id: 'altman', x: -660, y: 180, w: 470, h: 500,""", """  { id: 'altman', x: -1000, y: 150, w: 470, h: 500,"""),
("""  { id: 'amodei', x: 330, y: -60, w: 420, h: 520,""", """  { id: 'amodei', x: 0, y: -150, w: 420, h: 520,"""),
("""  { id: 'zuck', x: 1140, y: 220, w: 470, h: 470,""", """  { id: 'zuck', x: 1000, y: 150, w: 470, h: 470,"""),
("const fx = (fd) => fd.x + fd.side * 485;", "const fx = (fd) => fd.x;"),
("focus(fx(FOUND[0]) - 15, FOUND[0].y, -330)", "focus(fx(FOUND[0]) - 20, FOUND[0].y, -230)"),
("focus(fx(FOUND[0]) + 15, FOUND[0].y, -330)", "focus(fx(FOUND[0]) + 20, FOUND[0].y, -230)"),
("focus(fx(FOUND[1]) + 15, FOUND[1].y, -330)", "focus(fx(FOUND[1]) - 20, FOUND[1].y, -230)"),
("focus(fx(FOUND[1]) - 15, FOUND[1].y, -330)", "focus(fx(FOUND[1]) + 20, FOUND[1].y, -230)"),
("focus(fx(FOUND[2]) - 15, FOUND[2].y, -330)", "focus(fx(FOUND[2]) - 20, FOUND[2].y, -230)"),
("focus(fx(FOUND[2]) + 15, FOUND[2].y, -330)", "focus(fx(FOUND[2]) + 20, FOUND[2].y, -230)"),
("[F.sam, 1.12, 'softInOut'], [F.zuck + 6, 1.18, 'cruise']", "[F.sam, 0.84, 'softInOut'], [F.zuck + 6, 0.9, 'cruise']"),
("""  const sw = 1000, sh2 = 180;
  const sg = billboard(fd.x + fd.side * (fd.w / 2 + sw / 2 - 30), fd.y - 40, sw, sh2, 2);
  sg.classList.add('sign');
  const tx = el(sg, 'txt', '', fd.name);
  M.enter(tx, { at: fd.nameAt, frames: 6, ease: 'softLand', from: { y: 230 } });
  M.exit(tx, { at: F.more - 4, frames: 5, ease: 'accelExit', to: { y: 240 }, hide: true });""",
"""  const lb = el(map, 'label', `left:${960 + fd.x - 600}px;top:${540 + fd.y + 70}px;width:1200px`, fd.name);
  M.enter(lb, { at: fd.nameAt, frames: 5, ease: 'softLand', from: { scale: 1.6 } });
  M.mark(fd.nameAt, 'enter', fd.name + ' label');
  M.exit(lb, { at: F.more - 3, frames: 4, ease: 'accelExit', to: { scale: 0.85 }, hide: true });"""),
(".sign { position: absolute; overflow: hidden; }",
 ".label { position: absolute; text-align: center; white-space: pre; font-weight: 700; font-size: 150px; line-height: 150px; letter-spacing: -0.03em; color: #fff; transform: translateZ(3px);\n  text-shadow: 0 0 0 #000, 4px 4px 0 #0b0b0d, -4px 4px 0 #0b0b0d, 4px -4px 0 #0b0b0d, -4px -4px 0 #0b0b0d, 0 6px 0 #0b0b0d, 0 -6px 0 #0b0b0d, 6px 0 0 #0b0b0d, -6px 0 0 #0b0b0d; }"),
# far field only once the map runs to the horizon
("M.kf('#far', '--fi', farK.map(([f, v]) => [f, v]), { fmt: (v) => String(v) });",
 "M.kf('#far', '--fi', farK.map(([f, v]) => [f, v]), { fmt: (v) => String(v) });\nM.hide('#far', 0); M.show('#far', F.if);"),
# bigger GPU rows, fewer
("const steps = [[F.gpus - 3, 4], [F.gpus + 1, 10], [F.gpus + 5, 18], [F.gpus + 9, 30]];", "const steps = [[F.gpus - 3, 3], [F.gpus + 1, 6], [F.gpus + 5, 10], [F.gpus + 9, 15]];"),
("const g = el(map, 'glow', `left:${960 + x - 200}px;top:${540 + y - 55}px;width:400px;height:110px`);", "const g = el(map, 'glow', `left:${960 + x - 380}px;top:${540 + y - 80}px;width:760px;height:160px`);"),
("const b = billboard(x, y, 400, 110, 3);", "const b = billboard(x, y, 760, 210, 3);"),
("from: { y: -560 } });", "from: { y: -700 } });"),
# a longer pull to the horizon
("[F.the2, 0.34, 'softInOut'], [F.world, 0.33, 'cruise']];", "[F.the2, 0.25, 'softInOut'], [F.world, 0.245, 'cruise']];"),
("const z0 = 0.33, z1 = 3.75", "const z0 = 0.245, z1 = 3.75"),
("[F.the2, 68, 'softInOut'],\n  [F.world - 2, 68]", "[F.the2, 70, 'softInOut'],\n  [F.world - 2, 70]"),
# 'real' = the bar at night (R19), not the cut-away
("'<img src=\"./media/tiles/g_R14_0.3.jpg\"><img class=\"px\" data-b=\"64\" src=\"./media/r14_px64.jpg\"><img class=\"px\" data-b=\"32\" src=\"./media/r14_px32.jpg\"><img class=\"px\" data-b=\"16\" src=\"./media/r14_px16.jpg\">'",
 "'<img src=\"./media/tiles/g_R19_0.2.jpg\"><img class=\"px\" data-b=\"64\" src=\"./media/r19_px64.jpg\"><img class=\"px\" data-b=\"32\" src=\"./media/r19_px32.jpg\"><img class=\"px\" data-b=\"16\" src=\"./media/r19_px16.jpg\">'"),
('<img id="rpx" src="./media/r14_px16.jpg">', '<img id="rpx" src="./media/r19_px16.jpg">'),
('<video id="rvid" src="./media/R14.mp4"', '<video id="rvid" src="./media/R19.mp4"'),
("rv.dataset.mediaStart = '0.3';", "rv.dataset.mediaStart = '0.2';"),
("rw.dataset.mediaStart = '0.4';", "rw.dataset.mediaStart = '1.0';"),
# stronger scrims; top lines get one too
("background: radial-gradient(closest-side, rgba(0,0,0,.62), rgba(0,0,0,0)); }", "background: radial-gradient(closest-side, rgba(0,0,0,.8), rgba(0,0,0,.45) 55%, rgba(0,0,0,0)); }"),
("phrase([[3, 'M'], [4, 'M'], [5, 'M']], { x: 960, y: 120, until: F.sam });", "phrase([[3, 'M'], [4, 'M'], [5, 'M']], { x: 960, y: 120, until: F.sam, scrim: [1000, 300] });"),
("phrase([[40, 'XL', { slam: true }]], { x: 1440, y: 430, until: DUR, scrim: [900, 460] });", "phrase([[40, 'XL', { slam: true }]], { x: 1440, y: 430, until: DUR, scrim: [1100, 620] });"),
("phrase([[29, 'XL', { big: true }]], { x: 960, y: 430, until: F.side2 - 6, scrim: [1000, 460] });", "phrase([[29, 'XL', { big: true }]], { x: 960, y: 430, until: F.side2 - 6, scrim: [1100, 560] });"),
]
for a,b in rep:
    assert a in s, 'MISSING: ' + a[:80]
    s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s); print('ok')
