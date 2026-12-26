# Baut ../index.html aus den Einzeldateien. Aufruf: python3 build.py (im Ordner quellcode)
t=open('template.html',encoding='utf-8').read()
def safe(s): return s.replace('</script','<\\/script')
for k,f in [('DIAG','diagrams.js'),('DRILLS','drills.js'),('STORIES','maerchen.js'),('HEFT','heft.js'),('KLASSENARBEIT','klassenarbeit.js'),('CONTENT','content.js'),('APP','app.js'),('LERNWEG','lernweg.js'),('PONG','pong.js'),('HELDENBILD','heldenbild.js'),('PUZZLE','puzzle.js')]:
    t=t.replace('/*%s*/'%k, safe(open(f,encoding='utf-8').read()),1)
open('../index.html','w',encoding='utf-8').write(t)
print(len(t))
