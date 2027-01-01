// Metres along the two sides of Clock Road. The return loops widen into
// paved lay-bys so the coach can turn beyond the end of each platform.
export const stops=[
 [-211.39,'西渡口','West Ferry','L10'],
 [-146.67,'报时广场','Bell Square','L09'],
 [-94.17,'海镜大厦','Glass House','L20'],
 [-25.83,'市民档案室','Public Records','L21'],
 [92.23,'榕树球场','Banyan Court','L06'],
 [137.846,'九号楼','Block Nine','L07'],
 [226.22,'榕东站','East Line','L19']
]
const west=-249.17,east=275.85,len=east-west,mid=-95.687,r=4.269,lane=1.504,turn=Math.PI*r
export const half=len+turn,loop=2*half
export function locate(q){
 const dir=q<half?1:-1,t=q%half
 if(t>=len){
  const a=(t-len)/r
  return {x:(dir>0?east:west)+dir*Math.sin(a)*r,z:mid+dir*r*Math.cos(a),heading:dir*Math.PI/2+a}
 }
 const x=dir>0?west+t:east-t,edge=Math.min(t,len-t),w=Math.max(0,1-edge/11.7)
 const slope=6*w*(1-w)*(r-lane)/11.7*(t<len*.5?-1:1)
 return {x,z:mid+dir*(lane+(r-lane)*w*w*(3-2*w)),heading:dir*Math.PI/2-Math.atan(slope)}
}
export const calls=[]
for(let d of [1,-1])for(let i=0;i<stops.length;i++){
 const id=d===1?i:stops.length-1-i
 const [x,cn,name,place]=stops[id]
 const q=d===1?x-west:half+east-x
 calls.push({id,name,cn,place,x,q,d,z:mid+d*lane,sidewalk:-96+d*4.38,order:calls.length})
}
export const dist=(a,b)=>(b-a+loop)%loop
export function trainAt(order=0){
 const at=calls[order]
 return {q:at.q,...locate(at.q),speed:0,wait:2.613,at,next:calls[(order+1)%calls.length],blink:0,travelled:0}
}
// Continuous collision checking is done in metres, independently of frame rate.
// A moving cycle is checked along its length, including both wheels.
export function contains(b,x,z,pad=.271){
 if(Math.abs(b.x-x)>5||Math.abs(b.z-z)>5)return false
 const sn=Math.sin(b.heading),cs=Math.cos(b.heading),u=x-b.x,v=z-b.z
 return Math.abs(u*sn+v*cs)<3.314+pad&&Math.abs(u*cs-v*sn)<1.184+pad
}
export function advanceCoach(b,dt,clearance=Infinity){
 const q=b.q
 if(b.wait>0){
  b.wait=Math.max(0,b.wait-dt)
  return 0
 }
 let remaining=dist(q,b.next.q),turnAt=len-q%half
 const roadLimit=turnAt<9?3.18:Math.min(11.51,Math.sqrt(3.18**2+5.7*(turnAt-9)))
 const target=Math.min(roadLimit,Math.sqrt(5.49*remaining),Math.sqrt(8.02*Math.max(0,clearance-.058)))
 b.speed+=Math.max(-4.137*dt,Math.min(target-b.speed,2.726*dt))
 let change=Math.min(b.speed*dt,remaining,Math.max(0,clearance))
 if(change+.001>=remaining){
  b.q=b.next.q;b.at=b.next;b.next=calls[(b.at.order+1)%calls.length]
  b.speed=0;b.wait=2.913;b.blink++
 }else{
  if(clearance<change+.001)b.speed=0
  b.q=(q+change)%loop
  if(change>.00001)b.at=null
 }
 b.travelled+=change;Object.assign(b,locate(b.q))
 return change
}
