p='index.html'; s=open(p,encoding='utf8').read()
rep=[
# no filter / clip-path around the 3D scene (it forces a render surface that drops tiles and flashed black); the freeze is two blend overlays
("#worldwrap { --cr: 0; --gs: 0; clip-path: inset(0 calc(var(--cr) * 1%) 0 0); filter: grayscale(var(--gs)) brightness(calc(1 - var(--gs) * .5)) contrast(calc(1 - var(--gs) * .15)); }",
 "#freezeA { left: 0; width: 960px; background: #808080; mix-blend-mode: saturation; }\n#freezeB { left: 0; width: 960px; background: rgba(0,0,0,.5); }"),
("""    <div id="light" class="full"></div>
  </div></div>""", """    <div id="light" class="full"></div>
  </div></div>
  <div id="freezeA" class="full"></div><div id="freezeB" class="full"></div>"""),
("M.kf('#worldwrap', '--cr', [[0, 0], [F.a - 1, 0], [F.a, 50]], { fmt: (v) => String(v) });\n", ""),
("M.kf('#worldwrap', '--gs', [[0, 0], [F.wont, 0], [F.wont, 1]], { fmt: (v) => String(v) });",
 "M.hide('#freezeA', 0); M.show('#freezeA', F.wont); M.hide('#freezeB', 0); M.show('#freezeB', F.wont);"),
# a gentler final pull (the extreme one was the black-frame culprit)
("const back = [[F.a - 1, 3.75], [F.a, 2.2], [F.wont, 0.2, 'softInOut'], [DUR, 0.2]];", "const back = [[F.a - 1, 3.75], [F.a, 2.2], [F.wont, 0.3, 'softInOut'], [DUR, 0.3]];"),
("TILT.concat([[F.a, 0], [F.wont, 64, 'softInOut'], [DUR, 64]]));", "TILT.concat([[F.a, 0], [F.wont, 56, 'softInOut'], [DUR, 56]]));"),
("const TILTALL = TILT.concat([[F.a, 0], [F.wont, 64, 'softInOut'], [DUR, 64]]);", "const TILTALL = TILT.concat([[F.a, 0], [F.wont, 56, 'softInOut'], [DUR, 56]]);"),
]
for a,b in rep:
    assert a in s, 'MISSING: ' + a[:80]
    s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s); print('ok')
