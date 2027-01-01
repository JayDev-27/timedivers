// The chart and the navigator use the same measured graph. Route to an
// entrance, not the centre of the parcel. The short dotted lead-in only
// connects a visitor to the public route, it never teleports the player.
const gap=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const flat=p=>[p[0],p.at(-1)]
const nodeKey=p=>flat(p).map(t=>Math.round(t*1000)).join('/')
export function streetGraph(ward){
 const nodes=[],links=[],index=new Map(),places={}
 function node(p){
  const key=nodeKey(p)
  if(!index.has(key)){
   index.set(key,nodes.length)
   nodes.push({pt:flat(p),i:nodes.length,legs:[]})
  }
  return nodes[index.get(key)]
 }
 for(const e of ward.edges){
   let a=node(e.a),b=node(e.b),street=ward.streets[e.road]
   const {kind,name}=street
   let stair=kind==='stairs'&&Math.max(a.pt[1],b.pt[1])>-62.001&&Math.min(a.pt[1],b.pt[1])< -37.999
   let road={a,b,name,kind,d:e.meters,stair}
   links.push(road)
   a.legs.push({to:b,road});b.legs.push({to:a,road})
 }
 for(const p of ward.places)places[p.id]=nodes[index.get(nodeKey(p.at))]
 const cache=new Map()
 function distances(dest,bike){
   let id=dest+'/'+Boolean(bike)
   if(cache.has(id))return cache.get(id)
   const end=places[dest]
   if(!end)throw Error('No public street for '+dest)
   let costs=new Float64Array(nodes.length).fill(Infinity),checked=new Uint8Array(nodes.length)
   let next=[],roads=[]
   costs[end.i]=0
   for(;;){
    let at=-1,c=Infinity
    for(let i=0;i<nodes.length;i++)if(!checked[i]&&costs[i]<c){c=costs[i];at=i}
    if(at<0)break
    checked[at]=1
    for(let {to,road} of nodes[at].legs){
     const weight=bike&&road.stair&&dest!=='L08'?Infinity:road.d
     if(c+weight<costs[to.i]){
       costs[to.i]=c+weight;next[to.i]=nodes[at];roads[to.i]=road
     }
    }
   }
   const result={costs,next,roads,end}
   cache.set(id,result)
   return result
 }
 function search(x,z,dest,bike=false){
   const {costs,next,roads,end}=distances(dest,bike)
   let closest=Infinity,candidates=[]
   const start=[x,z]
   for(let road of links){
    const {a,b}=road
    if(bike&&road.stair&&dest!=='L08')continue
    const r=a.pt,t=b.pt
    let dx=t[0]-r[0],dz=t[1]-r[1]
    let q=Math.min(1,Math.max(0,((x-r[0])*dx+(z-r[1])*dz)/(dx*dx+dz*dz)))
    let foot=[r[0]+q*dx,r[1]+q*dz]
    let d=gap(foot,start)
    if(d>closest+2.1)continue
    closest=Math.min(closest,d)
    candidates.push({foot,road,d})
   }
   let best=Infinity,chosen
   for(const c of candidates){
    if(c.d>closest+2.1)continue
    for(let n of [c.road.a,c.road.b]){
     let cost=c.d+gap(c.foot,n.pt)+costs[n.i]
     if(cost<best){best=cost;chosen={...c,n}}
    }
   }
   if(!chosen)return null
   const {d,road,foot}=chosen
   let n=chosen.n,points=[foot],streets=[]
   function add(node,street){
    if(gap(points.at(-1),node.pt)<.019)return
    points.push(node.pt)
    streets.push(street)
   }
   add(n,road)
   while(n!==end){
    let r=roads[n.i];n=next[n.i]
    if(!n)return null
    add(n,r)
   }
   let dist=d,turn=null
   for(let j=1;j<points.length;j++){
    let a=points[j-1],b=points[j],c=points[j+1]
    dist+=gap(a,b)
    if(!c||turn)continue
    let p=Math.atan2(b[1]-a[1],b[0]-a[0]),q=Math.atan2(c[1]-b[1],c[0]-b[0])
    let k=Math.atan2(Math.sin(q-p),Math.cos(q-p))
    if(Math.abs(k)>.47)turn={way:k>0?'right':'left',meters:dist,next:streets[j]}
   }
   return {points,meters:dist,turn,lead:d,from:foot,leg:streets[0],steps:streets.some(s=>s.stair)}
 }
 return {search,nodes,places,links}
}

