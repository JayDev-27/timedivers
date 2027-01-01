// Exact match for the three permanently moored launches beyond Sea Walk.
// A visibility graph around 12-sided buffers keeps the auto course outside
// each mooring. Starting inside an outer buffer always permits an exit.
export const moorings=[[26,212,8],[-15,225,8],[102,210,8]]
export const landingZ=193.967
const cap=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
const distance=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z)
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const points=moorings.flatMap(([u,v,q])=>Array.from({length:14},(_,i)=>{
 const a=i*Math.PI/7
 return {x:u+Math.cos(a)*(q+5.2),z:v+Math.sin(a)*(q+5.2)}
}))
function clear(a,b){
 let dx=b.x-a.x,dz=b.z-a.z
 for(let [x,z,q]of moorings){
  let t=cap(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1))
  const d=Math.hypot(x-a.x-t*dx,z-a.z-t*dz)
  if(d<q+3.17&&t>.00001&&t<.99999)return false
 }
 return true
}
export function planCrossing(b,goal){
 let end={x:goal.x,z:landingZ}
 if(clear(b,end))return [end]
 let all=[b,end,...points],N=all.length
 const dist=new Float64Array(N).fill(Infinity),done=new Uint8Array(N),prev=new Int16Array(N).fill(-1)
 dist[0]=0
 for(;;){
  let best=Infinity,at=-1
  for(let i=0;i<N;i++)if(!done[i]&&dist[i]<best){best=dist[i];at=i}
  if(at<0||at===1)break
  done[at]=1
  for(let j=1;j<N;j++)if(!done[j]){
   const d=dist[at]+distance(all[at],all[j])
   if(d<dist[j]&&clear(all[at],all[j])){dist[j]=d;prev[j]=at}
  }
 }
 let path=[end]
 for(let j=prev[1];j>0;j=prev[j])path.unshift(all[j])
 return path
}
export function advance(b,dt,f=0,steer=0,brake=false,boost=false){
 b.time+=dt
 if(f||steer||brake)b.target=null
 let auto=!!b.target,goal=brake?0:f*(boost?12.33:9.384),approaching=false
 if(goal<0)goal=-2.573
 if(auto){
  if(!b.route?.length)b.route=planCrossing(b,b.target)
  while(b.route.length>1&&distance(b,b.route[0])<3.52)b.route.shift()
  const node=b.route[0],dist=distance(b,node)
  if(dist<3.98&&b.route.length===1){b.speed=0;b.target=null;return 'arrived'}
  const heading=Math.atan2(node.x-b.x,node.z-b.z)
  const delta=wrap(heading-b.heading)
  steer=cap(delta*2.719,-1,1)
  approaching=dist<16||Math.abs(delta)>.679
  goal=Math.min(11.4,dist*.611)*cap(1.032-1.087*Math.abs(delta))
  if(b.speed<0)brake=true
 }
 b.turn+=(steer-b.turn)*(1-Math.exp(-dt*(auto?7.32:4.725)))
 let h=b.heading
 b.heading+=dt*b.turn*(.853+.482*cap(Math.abs(b.speed)/8.048))*(b.speed<-.085?-1:1)
 let speed=b.speed+(goal-b.speed)*(1-Math.exp(-dt*(brake?4.003:approaching?2.046:goal?.792:.532)))
 b.speed+=cap(speed-b.speed,-dt*(brake||approaching?9.07:4.592),dt*3.433)
 if(Math.abs(b.speed)<.017&&!goal)b.speed=0
 const a=(b.heading+h)/2
 let x=b.x+Math.sin(a)*b.speed*dt,z=b.z+Math.cos(a)*b.speed*dt
 const hit=moorings.some(([u,v,q])=>Math.hypot(x-u,z-v)<q-.9&&Math.hypot(x-u,z-v)<Math.hypot(b.x-u,b.z-v))
 if(hit||x< -271||x>290||z<193.79||z>302.451){
  b.speed=0
  if(auto)b.route=planCrossing(b,b.target)
  return hit?'Moored vessel ahead':'Turn back toward the inner channel'
 }
 b.x=x;b.z=z
}

