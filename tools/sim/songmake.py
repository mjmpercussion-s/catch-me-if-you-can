# Makes a test copy of the game with a hook (window.__s) for the song autopilot. Usage: python3 tools/sim/songmake.py index.html /tmp/song.html
import sys
s=open(sys.argv[1]).read()
hook="window.__s={update,reset,shift,pickSong,setupSong,get song(){return song},get cars(){return cars},get state(){return state},set state(x){state=x},set mode(x){mode=x},spd,SONGS,get px(){return px}};\n"
assert "window.claude?.hot?.snapshot" in s
s=s.replace("window.claude?.hot?.snapshot",hook+"window.claude?.hot?.snapshot",1)
s=s.replace("  fit();\n  drawMeter();\n  requestAnimationFrame(frame);","  fit();\n  drawMeter();")
open(sys.argv[2],'w').write(s)
