p='index.html'; s=open(p,encoding='utf8').read()
a="""for (let n = -6; n <= 1; n++) for (let m = -3; m <= 2; m++)
  el(map, 'chunk',"""
b="""const tableChunks = [];
for (let n = -6; n <= 1; n++) for (let m = -3; m <= 2; m++)
  tableChunks[tableChunks.length] = el(map, 'chunk',"""
assert a in s; s=s.replace(a,b)
a="for (const { c, d } of farChunks) { M.hide(c, 0); M.show(c, F.if + Math.max(0, d - 1) * 2); }"
assert a in s
s=s.replace(a, a+"\nfor (const c of tableChunks) M.hide(c, F.if + 2);   // the far map replaces the table (two near-coplanar planes fight)")
open(p,'w',encoding='utf8').write(s); print('ok')
