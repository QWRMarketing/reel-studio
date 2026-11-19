p='index.html'; s=open(p,encoding='utf8').read()
a="""const tableChunks = [];
for (let n = -6; n <= 1; n++) for (let m = -3; m <= 2; m++)
  tableChunks[tableChunks.length] = el(map, 'chunk',"""
assert a in s
s=s.replace(a, """const tableChunks = [];   // the table is the screen-space backdrop on #stage (3D table chunks got culled near the lens)
if (false) for (let n = -6; n <= 1; n++) for (let m = -3; m <= 2; m++)
  tableChunks[tableChunks.length] = el(map, 'chunk',""")
open(p,'w',encoding='utf8').write(s); print('ok')
