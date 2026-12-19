import sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
hook="window.__g={update,reset,shift,get cars(){return cars},get pl(){return pl},get px(){return px},get v(){return v},get t(){return t},get state(){return state},set state(x){state=x},py,LANES};\n"
s=s.replace("window.claude?.hot?.snapshot",hook+"window.claude?.hot?.snapshot",1)
s=s.replace("  fit();\n  drawMeter();\n  requestAnimationFrame(frame);","  fit();\n  drawMeter();")
open(dst,'w').write(s)
