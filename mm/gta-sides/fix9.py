p='index.html'; s=open(p,encoding='utf8').read()
a="M.kf('#cam', 'scale', ZOOM.concat(back));"
assert a in s
s=s.replace(a, """// camera = a real dolly in depth (translateZ), not a 2D scale: a flat scale leaves depth unscaled, and wide pulls then
// push the board past the lens and Chrome drops pieces of it. Apparent scale s at the board  <=>  z = PERSP - PERSP / s.
const PERSP = 3200;
M.kf('#cam', 'z', ZOOM.concat(back).map(([f, v, e]) => (e ? [f, +(PERSP - PERSP / v).toFixed(1), e] : [f, +(PERSP - PERSP / v).toFixed(1)])));""")
open(p,'w',encoding='utf8').write(s); print('ok')
