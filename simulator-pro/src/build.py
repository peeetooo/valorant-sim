import os
d=os.path.dirname(os.path.abspath(__file__))+'/'
out=os.path.join(d,'..','index.html')
head=open(d+'head.html').read()
parts=[open(d+f).read() for f in ['map.js','agents.js','macros.js','maps.js','app.js','skills.js','human.js','weapons.js','stance.js','brain.js','macromode.js','ui.js','intro.js','match.js','actioncam.js','flip.js','tour.js','cutin.js','dbgview.js'] if os.path.exists(d+f)]
js='\n'.join(parts)
js=js.replace('__SHEET__','data:image/webp;base64,'+open(d+'sheet.b64').read()).replace('__MAP__','data:image/jpeg;base64,'+open(d+'map.b64').read())
for k in ['split','bind','ascent','breeze','fracture','pearl','lotus','sunset','abyss']:
    js=js.replace(f'__MAPIMG_{k}__','data:image/jpeg;base64,'+open(d+f'map_{k}.b64').read())
for k in ['haven','split','bind','ascent','breeze','fracture','pearl','lotus','sunset','abyss']:
    js=js.replace(f'__MAPFLIP_{k}__','data:image/jpeg;base64,'+open(d+f'mapf_{k}.b64').read())
open(out,'w').write(head+'<script>\n{\n'+js+'\n}\n</script>\n</body>\n</html>\n')
print('built',len(head)+len(js))
