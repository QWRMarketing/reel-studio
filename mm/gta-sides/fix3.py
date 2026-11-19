p='index.html'; s=open(p,encoding='utf8').read()
rep=[
# scrim under the words, not over them
("""  const box = el(caps, 'cap', `left:${x - 1000}px;top:${y}px;width:2000px`);
  if (scrim) { const s = el(caps, 'scrim', `left:${x - scrim[0] / 2}px;top:${y - scrim[1] / 2 + 60}px;width:${scrim[0]}px;height:${scrim[1]}px`); M.hide(s, 0); M.show(s, on(items[0][0]), until); }""",
"""  if (scrim) { const s = el(caps, 'scrim', `left:${x - scrim[0] / 2}px;top:${y - scrim[1] / 2 + 60}px;width:${scrim[0]}px;height:${scrim[1]}px`); M.hide(s, 0); M.show(s, on(items[0][0]), until); }
  const box = el(caps, 'cap', `left:${x - 1000}px;top:${y}px;width:2000px`);"""),
# GPUs: real H100 photos as standing prints that rain onto the board
("const steps = [[F.gpus - 3, 3], [F.gpus + 1, 6], [F.gpus + 5, 10], [F.gpus + 9, 15]];", "const steps = [[F.gpus - 3, 1], [F.gpus + 1, 3], [F.gpus + 5, 6], [F.gpus + 9, 10]];\nconst GPUS = [['gpu1', 640, 272], ['gpu2', 600, 312], ['gpu3', 330, 480]];"),
("""    const g = el(map, 'glow', `left:${960 + x - 380}px;top:${540 + y - 80}px;width:760px;height:160px`);
    M.enter(g, { at: at + 4, frames: 4, ease: 'softLand', from: { scale: 0.4 } });
    const b = billboard(x, y, 760, 210, 3);
    const s = el(b, 'stand', '', '<img src="./media/gpus.png" style="filter:drop-shadow(0 0 0 #000)">');
    M.enter(s, { at: at + (gi % 3), frames: 5, ease: 'gentleIn', from: { y: -700 } });""",
"""    const [src, gw, gh] = GPUS[gi % 3];
    const g = el(map, 'glow', `left:${960 + x - gw * 0.65}px;top:${540 + y - 70}px;width:${gw * 1.3}px;height:140px`);
    M.enter(g, { at: at + (gi % 3) + 5, frames: 4, ease: 'softLand', from: { scale: 0.4 } });
    const b = billboard(x, y, gw, gh, 3);
    const s = el(b, 'print', '', `<img src="./media/${src}.jpg">`);
    M.enter(s, { at: at + (gi % 3), frames: 5, ease: 'gentleIn', from: { y: -900 } });"""),
(".label {", ".print { position: absolute; inset: 0; background: #f4f2ee; padding: 10px; box-shadow: 0 0 0 3px #ff2f8a, 0 0 40px rgba(255,47,138,.55); }\n.print img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.label {"),
# the map runs to the horizon: a 50 x 50 far field, seen from high up
("#far { position: absolute; left: -2790px; top: -3210px; width: 7500px; height: 7500px; transform: translateZ(-3px); --fi: 36;",
 "#far { position: absolute; left: -6690px; top: -7110px; width: 15000px; height: 15000px; transform: translateZ(-3px); --fi: 41;"),
("url(./media/mosaic_dc.jpg) 0 0 / 7500px 7500px;", "url(./media/mosaic_dc.jpg) 0 0 / 7500px 7500px repeat;"),
("const farK = [[0, 36], [F.if - 1, 36]];", "const farK = [[0, 41], [F.if - 1, 41]];"),
("for (let v = 36, f = F.if; f <= F.big + 6; f += 2) { const nv = Math.max(0, v - 4.5); farK.push([f, v], [f, nv]); v = nv; }",
 "for (let v = 41, f = F.if; f <= F.big + 4; f += 2) { const nv = Math.max(0, +(v - 4.6).toFixed(2)); farK.push([f, v], [f, nv]); v = nv; }"),
("[F.the2, 0.25, 'softInOut'], [F.world, 0.245, 'cruise']];", "[F.the2, 0.15, 'softInOut'], [F.world, 0.148, 'cruise']];"),
("const z0 = 0.245, z1 = 3.75", "const z0 = 0.148, z1 = 3.75"),
("[F.if, 60], [F.the2, 70, 'softInOut'],\n  [F.world - 2, 70]", "[F.if, 58], [F.the2, 50, 'softInOut'],\n  [F.world - 2, 50]"),
("[F.if, ...focus(250, 0, -300), 'cruise'], [F.the2, ...focus(250, 0, -700), 'softInOut'],\n  [F.world, ...focus(260, 0, -720), 'cruise']",
 "[F.if, ...focus(250, 0, -300), 'cruise'], [F.the2, ...focus(200, 200, -900), 'softInOut'],\n  [F.world, ...focus(220, 210, -900), 'cruise']"),
]
for a,b in rep:
    assert a in s, 'MISSING: ' + a[:80]
    s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s); print('ok')
