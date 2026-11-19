p='index.html'; s=open(p,encoding='utf8').read()
rep=[
("M.kf('#tilt', 'rotationX', TILT);\n", ""),
("M.kf('#cam', 'scale', ZOOM);\n", ""),
("M.kf('#haze', 'opacity', [[0, 0]]);  // overwritten below; keeps the property owned once\n", ""),
("M.kf('#rcard', 'rotation', [[F.side2 + 5, 0], [F.react, 0]]);\n", ""),
("M.enter('#rcard', {", "M.enter(M.wrap('#rcard'), {"),
("for (let s = 0, f = F.if; f <= F.big + 6; f += 2, s++) farK.push([f, 36], [f, Math.max(0, 36 - (s + 1) * 4.5)]);",
 "for (let v = 36, f = F.if; f <= F.big + 6; f += 2) { const nv = Math.max(0, v - 4.5); farK.push([f, v], [f, nv]); v = nv; }"),
("M.cut(SW, { show: ['#real'] });\n", "M.mark(SW, 'cut', 'tile fills the frame');\n"),
("const back = [[F.a, 1.35], [F.wont, 0.2, 'softInOut'], [DUR, 0.2]];", "const back = [[F.a - 1, 3.75], [F.a, 2.2], [F.wont, 0.2, 'softInOut'], [DUR, 0.2]];"),
("M.kf('#cam', 'scale', ZOOM.concat(back), {});", "M.kf('#cam', 'scale', ZOOM.concat(back));"),
("font-size: 170px; line-height: 170px;", "font-size: 130px; line-height: 130px;"),
("  const sw = 1000, sh2 = 220;", "  const sw = 1000, sh2 = 180;"),
("const focus = (x, y, dy = 0) => [-x, -(y + dy)];", "const focus = (x, y, dy = 0) => [-x, -(y + dy)];\nconst fx = (fd) => fd.x + fd.side * 485;"),
("focus(FOUND[0].x + 230, FOUND[0].y, -330)", "focus(fx(FOUND[0]) - 15, FOUND[0].y, -330)"),
("focus(FOUND[0].x + 270, FOUND[0].y, -330)", "focus(fx(FOUND[0]) + 15, FOUND[0].y, -330)"),
("focus(FOUND[1].x - 230, FOUND[1].y, -330)", "focus(fx(FOUND[1]) + 15, FOUND[1].y, -330)"),
("focus(FOUND[1].x - 270, FOUND[1].y, -330)", "focus(fx(FOUND[1]) - 15, FOUND[1].y, -330)"),
("focus(FOUND[2].x + 230, FOUND[2].y, -330)", "focus(fx(FOUND[2]) - 15, FOUND[2].y, -330)"),
("focus(FOUND[2].x + 250, FOUND[2].y, -330)", "focus(fx(FOUND[2]) + 15, FOUND[2].y, -330)"),
]
for a,b in rep:
    assert a in s, a[:70]
    s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s); print('ok')
