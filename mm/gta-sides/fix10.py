p='index.html'; s=open(p,encoding='utf8').read()
rep=[
("'d_goo0','d_goo1','d_A8_2','d_A20_2','d_A9_2'];", "'d_goo0','d_goo1','d_A8_2','d_A9_2'];"),
("#stage { perspective: 3200px; perspective-origin: 960px 540px; overflow: hidden; }",
 "#stage { perspective: 3200px; perspective-origin: 960px 540px; overflow: hidden; background: linear-gradient(rgba(9,9,11,.72), rgba(9,9,11,.72)), url(./media/concrete034.jpg) 0 0 / 900px; }"),
]
for a,b in rep:
    assert a in s, 'MISSING: ' + a[:80]
    s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s); print('ok')
