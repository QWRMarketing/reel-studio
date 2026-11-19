p='index.html'; s=open(p,encoding='utf8').read()
a="M.kf('#cam', 'scale', ZOOM.concat(back));"
assert a in s
s=s.replace(a, a+"\nM.kf('#cam', 'scaleZ', ZOOM.concat(back));   // zoom the depth too, or a wide pull puts the far map behind the lens")
open(p,'w',encoding='utf8').write(s); print('ok')
