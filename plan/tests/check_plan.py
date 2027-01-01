"""Validate the authored story, floor survey and game data with Python 3.9+.
Usage: python3 plan/tests/check_plan.py [--verify-files] [--report]
"""
from collections import defaultdict, Counter
from itertools import product, permutations, combinations
from pathlib import Path
import sys, math, json, hashlib, struct
from heapq import heappush, heappop
from xml.etree import ElementTree as ET

root=Path(__file__).resolve().parents[2]
data=root/"plan/data"
def read(file): return json.loads((data/file).read_text(encoding="utf-8"))
def minute(s):
    h,m=map(int,s.split(":"))
    assert 0<=h<24 and 0<=m<60
    return h*60+m

def solve(f):
    code,*args,caption=f["test"]
    def matches(t):
        a,b,*rest=args
        if code=="delta":return minute(t)==(minute(a)+b)%1440
        if code=="steps":return minute(t)==(minute(a)+(rest[0]-b)*rest[1])%1440
        if code=="sport":return minute(t)==(minute(a)+b-rest[0]+rest[1])%1440
        if code=="match":return a[t]==b
        if code=="reverse":return a[t]==b[::-1]
        if code=="stamp":return a[t]==[b[0],{"left":"right","right":"left"}[b[1]]]
        if code=="first_after":return t==min(b,key=lambda x:(minute(x)-minute(a))%1440)
        raise AssertionError(f["id"])
    return [t for t in f["times"] if matches(t)]

def check_case(c):
    frames=c["frames"]
    assert len(frames)==3 and [f["at"] for f in frames]==c["route"]
    assert sum(c["stages"])==c["minutes"]>=20 and len(c["stages"])==7
    assert sorted(x["rank"] for x in c["choices"])==sorted(c["outcomes"])==["partial","saved","unchanged"]
    anchor_times=[]
    for f in frames:
        assert len(set(f["times"]))==3 and solve(f)==[f["answer"]],(f["id"],solve(f))
        assert len(f["views"])==2 and len(set(x["subject"] for x in f["views"]))==2
        assert all(x["region"]==f["at"] and x["compose"] and x["arrival"] for x in f["views"])
        assert f["file"] and f["proof"] and f["learn"] and f["hint"] and f["sound"]
        anchor_times.append(minute(f["answer"])+1440*f["dayOffset"])
    a,b,d=anchor_times
    assert minute(c["present"])-720<=a<b<d<minute(c["crime"])<minute(c["present"])
    routes=0
    decisions=Counter()
    # Negative tests use the proposed three named emulsion slots, not player aim or shader output.
    def expose(slots,candidate):
        if candidate is None or candidate["id"][:2]!=c["id"]:return slots
        key=candidate["id"][:-1]
        if key in slots or len(slots)>=3:return slots
        return {**slots,key:candidate["id"]}
    for views in product(*(f["views"] for f in frames)):
        for seq in permutations(views):
            slots={}
            for i,v in enumerate(seq):
                assert expose(slots,None)==slots
                slots=expose(slots,v)
                assert len(slots)==i+1 and expose(slots,v)==slots
                other=next(m for f in frames for m in f["views"] if m["id"][:-1]==v["id"][:-1] and m!=v)
                assert expose(slots,other)==slots
            assert len(slots)==3 and json.loads(json.dumps(slots))==slots
            evidence=set()
            for i,(f,v) in enumerate(zip(frames,views)):
                assert slots[f["id"]]==v["id"]
                if i:assert frames[i-1]["id"]+".link" in evidence
                evidence.update(v["grants"])
                assert f["id"]+".observation" in evidence and f["id"]+".link" in evidence
            assert len(evidence)==6
            routes+=1
            for o in c["choices"]:
                assert c["outcomes"][o["rank"]] and o["reason"]
                decisions[o["rank"]]+=1
    assert routes==48 and set(decisions.values())=={48}
    decks=list(product(*[f["times"] for f in frames]))
    valid=[s for s in decks if all(t in solve(f) for f,t in zip(frames,s))]
    assert len(valid)==1
    return dict(id=c['id'],planned_minutes=c["minutes"],capture_paths=routes,possible_time_triples=len(decks),valid_time_triples=len(valid),endings=dict(decisions))

def check_district(d,cs):
    pts={x["id"]:tuple(x["at"]) for x in d["places"]}
    assert len(pts)==len(d['places'])==30
    assert {p for v in d['routes'].values() for p in v["stops"]+v['optional']}==set(pts)
    links=defaultdict(list)
    for e in d["edges"]:
        a,b=tuple(e["a"]),tuple(e["b"])
        assert abs(math.dist(a,b)-e["meters"])<=0.0006
        k=d["streets"][e["road"]]["kind"]
        for i in range(101):
            t=i/100
            x,_,z=[a[j]*(1-t)+b[j]*t for j in range(3)]
            inwater=x< -80 and 60<z<120
            if inwater: assert k=="bridge" and abs(x+164)<1e-7
            assert -260<=x<=298 and -209<=z<=186
        links[a].append((b,math.dist(a,b),k))
        links[b].append((a,math.dist(a,b),k))
    def dist(a,stairs=True,bridge=True):
        todo=[(0,a)];cost={a:0}
        while todo:
            w,u=heappop(todo)
            if w>cost[u]: continue
            for b,x,k in links[u]:
                if (not stairs and k=="stairs") or (not bridge and k=="bridge"):continue
                if w+x<cost.get(b,1e8):
                    cost[b]=w+x
                    heappush(todo,(w+x,b))
        return cost
    assert len(dist(pts["L01"]))==len(links)
    for stairs,bridge in [(False,True),(True,False),(False,False)]:
        got=dist(pts["L01"],stairs,bridge)
        assert all(pt in got for k,pt in pts.items() if k not in (('L08',) if not stairs else ())+ (('L12',) if not bridge else ()))
    for c in cs:
        r=d["routes"][c["id"]]
        assert r["stops"]==["L01"]+c["route"]+["L01"]
        for key,steps in [(r,True),(r["accessible"],False)]:
            total=0
            for leg in key["legs"]:
                points=list(map(tuple,leg["points"]))
                assert points[0]==pts[leg["start"]] and points[-1]==pts[leg["end"]]
                for a,b in zip(points,points[1:]):assert any(v==b and (steps or k!="stairs") for v,x,k in links[a])
                best=dist(points[0],steps)[points[-1]]
                assert abs(leg["meters"]-best)<=.051 and abs(sum(math.dist(u,v) for u,v in zip(points,points[1:]))-best)<.001
                total+=best
            assert abs(total-key["meters"])<.051
    for a,b in combinations(d["places"],2):
        x,z,w,h=a["rect"];u,v,s,t=b["rect"]
        assert min(x+w,u+s)<=max(x,u) or min(z+h,v+t)<=max(z,v)
    return dict(places=len(pts),junctions_and_doors=len(links),links=len(d["edges"]),centerline_m=round(sum(e["meters"] for e in d["edges"]),1),street_loops=len(d["routes"]))

def verify_asset(path):
    raw=path.read_bytes()
    assert raw[:4]==b'glTF' and len(raw)==struct.unpack_from('<I',raw,8)[0]
    n=struct.unpack_from('<I',raw,12)[0]
    m=json.loads(raw[20:20+n])
    bins=raw[28+n:]
    textures=[]
    for im in m["images"]:
        v=m["bufferViews"][im["bufferView"]]
        textures.append(struct.unpack_from(">II",bins,v.get("byteOffset",0)+16))
    p=[p for mesh in m["meshes"] for p in mesh["primitives"]]
    assert all(x.get("mode",4)==4 for x in p)
    return dict(file=path.name,bytes=len(raw),meshes=len(m["meshes"]),vertices=sum(m['accessors'][v["attributes"]["POSITION"]]["count"] for v in p),triangles=sum(m['accessors'][v["indices"]]["count"]//3 for v in p),skins=len(m.get('skins',[])),animations=len(m.get("animations",[])),morphs=sum(len(v.get("targets",[])) for v in p),textures=textures,extensions=m.get("extensionsUsed"),meta=m["asset"]["extras"])

def check_survey(district,cases):
    places=read("locations.json")
    authored={p["id"]:p for p in district["places"]}
    survey=read("survey.json")
    sheets=survey["sheets"]
    assert set(authored)==set(sheets)=={p["id"] for p in places}
    assert len(places)==30
    points=walkable=levels=0
    for site in places:
        name=site["id"]
        for key,value in authored[name].items():
            assert site.get(key)==value,(name,key)
        assert all((root/item).is_file() for item in site["kit"]),name
        assert (root/"assets/interface/ward"/(name+".jpg")).is_file()
        assert site["levels"]==[s["name"] for s in sheets[name]]
        for s in sheets[name]:
            levels+=1
            x,z,w,h=s["rect"]
            cols,rows=s["grid"]
            assert math.isclose(cols*s["step"],w) and math.isclose(rows*s["step"],h)
            points+=cols*rows
            walkable+=s["open"]
            assert 0<s["open"]<=cols*rows
            assert all(x<=a<=x+w and z<=b<=z+h for a,b,*rest in s["spots"])
            # The SVG and the in-game chart rely on non-overlapping run lengths.
            mask=bytearray(cols*rows)
            for key in ["void","walls","margin"]:
                for a,b,across,down in s[key]:
                    assert 0<=a<a+across<=cols and 0<=b<b+down<=rows,(name,key)
                    for j in range(b,b+down):
                        start=j*cols+a
                        assert not any(mask[start:start+across]),(name,key,start)
                        mask[start:start+across]=bytes([1])*across
            assert mask.count(0)==s["open"],(name,s["name"])
    assert survey["total"]==dict(points=points,passable=walkable)
    files=["Egret-Ward"]+list(authored)
    evidence=read("evidence.json")
    for story in cases:
        files.append("Case-"+story["id"])
        for f in story["frames"]:
            marks=evidence[f["id"]]
            sheet=next(s for s in sheets[f["at"]] if s["name"]==marks["level"])
            x,z,w,h=sheet["rect"]
            for item in marks["views"]+marks["clues"]:
                for key in ["stand","target"]:
                    u,v=item[key][0],item[key][-1]
                    assert x<=u<=x+w and z<=v<=z+h,(f["id"],key,u,v)
            for view in f["views"]:
                assert (root/"assets/interface/angles"/(view["id"]+".jpg")).is_file()
    for name in files:
        raw=(root/"plan/maps"/(name+".svg")).read_text(encoding="utf-8")
        assert not any(t in raw for t in ("undefined","NaN","Infinity","<script")),name
        svg=ET.fromstring(raw)
        assert svg.tag=="{http://www.w3.org/2000/svg}svg" and svg.get("viewBox"),name
    book=read("production.json")
    for chapter in book["chapters"]:
        assert all((root/f).is_file() for f in chapter["files"])
        assert all(0<n<=len(book["sources"]) for n in chapter["sources"])
    return dict(places=len(places),levels=levels,drawings=len(files),samples=points,walkable=walkable)

def main():
    cs=read("cases.json"); district=read("district.json")
    # references/ is optional (local studies, excluded from the public build), so
    # the character/visual checks only run when those files are present.
    character_path=root/"references/anime_character__chen_xiaoshi.glb"
    character=verify_asset(character_path) if character_path.is_file() else "skipped: optional references/ not included"
    summary=dict(cases=[check_case(c) for c in cs],map=check_district(district,cs),character=character)
    summary['survey']=check_survey(district,cs)
    locations_path=data/"locations.json"
    if "--verify-files" in sys.argv and (root/"references/INDEX.json").is_file() and locations_path.is_file():
        images=json.loads((root/"references/INDEX.json").read_text(encoding="utf-8"))
        assert len({i["id"] for i in images})==len({i["sha256"] for i in images})==len(images)
        for v in images:
            content=(root/v["path"]).read_bytes()
            assert hashlib.sha256(content).hexdigest()==v['sha256'] and v['bytes']==len(content)
        summary["visuals"]=dict(Counter(i["group"]for i in images))
        ids={v["id"] for v in images}
        for p in read("locations.json"):
            assert all(i in ids for i in p["references"])
            assert any(i[0] in 'ABCDE'for i in p["references"])
            assert any(i[0] in 'SJ'for i in p["references"])
            assert (root/"plan/maps"/(p["id"]+".svg")).is_file()
    print(json.dumps(summary,indent=2,ensure_ascii=False))
    if "--report" in sys.argv:(root/"plan/validation/design-checks.json").write_text(json.dumps(summary,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
if __name__=="__main__":main()
