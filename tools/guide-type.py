"""Subset the guide's location lettering from the same Noto Sans SC source
as tools/signage.py. Pass the original variable TTF as the first argument.
The included license is vendor/OFL-NotoSansSC.txt.
"""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
import sys

folder=Path(__file__).resolve().parents[1]/'plan'
files=[folder/'data/guide.js',*sorted((folder/'maps').glob('*.svg'))]
chars={0x3000}
for item in files:
    chars.update(ord(c) for c in item.read_text() if 0x3400<=ord(c)<=0x9fff)
font=TTFont(sys.argv[1])
assert chars<=set(font.getBestCmap())
options=subset.Options()
options.layout_features=[]
sub=subset.Subsetter(options=options)
sub.populate(unicodes=chars)
sub.subset(font)
instantiateVariableFont(font,{'wght':600},inplace=True,updateFontNames=False)
font.flavor='woff2'
font.save(folder/'data/locations-sc.woff2')
print(len(chars),'location characters')
