"""Optional offline prep. The checked-in assets/runtime files already contain the result.
Set GLTFPACK to a gltfpack 1.3 executable or to 'node /path/to/gltfpack/cli.js'.
"""
from pathlib import Path
import json,os,shlex,struct,subprocess
here=Path(__file__).resolve().parents[1]
models=here/'assets'/'models'
build=here/'assets'/'runtime'
build.mkdir(exist_ok=True)
exe=shlex.split(os.getenv('GLTFPACK','gltfpack'))
def triangles(doc):
    return sum(doc['accessors'][p['indices']]['count']//3 for m in doc['meshes']for p in m['primitives'])
report=[]
for path in sorted(models.glob('*/*.gltf')):
    asset=path.stem
    dest=build/(asset+'.glb')
    original=json.loads(path.read_bytes())
    t=triangles(original)
    target=max(.11,min(1,9300/t))
    if asset=='coast_rocks_03':target=.019
    args=['-vp','16','-vt','14','-si',str(round(target,3)),'-se','0.0015','-sv']
    if asset=='exterior_aircon_unit':args+=['-kn']
    if not dest.exists() or os.getenv('RECOOK'):
        subprocess.run(exe+['-i',str(path),'-o',str(dest)]+args,check=True)
    raw=dest.read_bytes()
    doc=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
    out=triangles(doc)
    print(asset,t,out,flush=True)
    report.append(dict(asset=asset,originalTriangles=t,triangles=out,bytes=len(raw),switches=args))
(build/'catalog.json').write_text(json.dumps(report,indent=2)+'\n')

