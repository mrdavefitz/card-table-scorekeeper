from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as iv
f=TTFont('../../fonts/fredoka-latin.woff2');f.flavor=None
print([a.axisTag for a in f['fvar'].axes]);f=iv(f,{a.axisTag:(700 if a.axisTag=='wght' else a.defaultValue) for a in f['fvar'].axes});f.save('fred.ttf')
