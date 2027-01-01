import {shrub,verge} from './understory.js'
import {T,scene,rand,pick,mix,pi,clamp,model,material,mats,instance as I,B,C,S,solid,line,flush,obj,light,label,v} from './engine.js'
import {floors,fixedFloor,height,ramp,ink,teal,blue,green,antique,coffee,fen,cable} from './quarter.js'
import {greens,leafy,tree,walls} from './lane.js'
import {iron,steel,porcelain,ebony,rust,cream,disk,hoop,wall,table,stool,lamps,clock,bike,plant,lunch,postbox,vase,paper,detail} from './props.js'
const paint=0xefe1b5
function ribbon(a,b,offset,width,m,h0,col){
 let [x,z]=a,dx=b[0]-x,dz=b[1]-z,len=Math.hypot(dx,dz),nx=-dz/len,nz=dx/len
 let n=Math.ceil(len/1.75)
 const p=[],uv=[],tri=[]
 for(let i=0;i<=n;i++){
  for(let s of [-.5,.5]){
   let xx=x+dx*i/n+nx*(offset+s*width),zz=z+dz*i/n+nz*(offset+s*width)
   let yy=height(xx,zz)+h0
   if(xx>-135&&zz>-.1&&zz<12.2)yy=height(xx,6)-.135
   p.push(xx,yy,zz);uv.push(i/n*len/(m==='road'?4.95:2.94),s*width/(m==='road'?4.95:2.94))
  }
  if(i<n){let k=i*2;tri.push(k,k+1,k+2,k+1,k+3,k+2)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(tri);g.computeVertexNormals()
 let mat=mats[m]
 if(col){
  mat=mat.clone();mat.color.multiply(new T.Color(col));mat.onBeforeCompile=mats[m].onBeforeCompile;mat.customProgramCacheKey=mats[m].customProgramCacheKey
 }
 obj(g,mat,0,0,0,false)
}
function lampPost(x,y,z,turn){
 const dx=Math.sin(turn),dz=Math.cos(turn)
 C(x,y+2.331,z,.068,4.67,iron,'metal');C(x,y+.401,z,.117,.847,iron,'metal')
 C(x,y+.091,z,.194,.14,ebony,'metal');C(x,y+4.688,z,.094,.122,0xab9152,'metal')
 line([x,y+4.61,z],[x+dx*.812,y+4.61,z+dz*.812],.036,iron,'metal')
 line([x,y+4.177,z],[x+dx*.687,y+4.61,z+dz*.687],.021,iron,'metal')
 lamps(x+dx*.817,y+4.272,z+dz*.817,.352,iron);solid(x,z,.19,.19)
}
export function paths(d){
 const lines=d.streets.filter(s=>s.kind!=='entry')
 for(const road of lines){
  if(road.kind==='bridge')continue
  let shared=road.kind==='shared',asp=shared?'road':road.name.includes('Quay')?'brickway':'lane'
  for(let j=1;j<road.line.length;j++){
   const a=road.line[j-1],b=road.line[j]
   if(road.name==='Salt Street'&&a[0]>=-135)continue
   let [ax,az]=a,[bx,bz]=b,len=Math.hypot(ax-bx,az-bz),dx=(bx-ax)/len,dz=(bz-az)/len
   let tilt=dx===0,w=road.width,cut=shared?1.39:.24,dep=tilt?-.074:-.09
   ribbon(a,b,0,w-cut*2,asp,dep,shared?0xb4aead:0xc5baac)
   for(let t of [-1,1])ribbon(a,b,t*(w-cut)/2,cut,'edge',dep+.006,0xf2d8c6)
   if(!shared)continue
   let sections=Math.max(1,Math.round(len/2))
   for(let i=0;i<sections;i++){
    let f=(i+.5)/sections,x=mix(ax,bx,f),z=mix(az,bz,f),l=len/sections
    if(tilt&&z>-.67&&z<12.71)continue
    let junction=lines.some(s=>{
     if(s===road||s.kind!=='shared')return false
     let p=s.line[0],q=s.line.at(-1)
     return tilt?Math.abs(p[1]-z)<s.width*.584&&p[0]<=x&&q[0]>=x:Math.abs(p[0]-x)<s.width*.584&&p[1]<=z&&q[1]>=z
    })
    if(junction)continue
    let sy=Math.atan2(bx-ax,bz-az)
    for(let t of [-1,1]){
     let off=t*(w/2-cut+.066),xx=x-dz*off,zz=z+dx*off
     let slope=(height(xx+.5*dx,zz+.5*dz)-height(xx-.5*dx,zz-.5*dz))
     B(xx,height(xx,zz)+dep+.014,zz,.154,.074,l-.006,0xb7afa1,'stone',-slope,sy)
     if(i%13===7&&t===(i%2?-1:1)&&Math.abs(z-6)>7){
     const a=xx-dz*t*.463,b=zz+dx*t*.463
     // Keep the pole beside the middle planter, outside the stair mouths.
     const atSteps=Math.abs(a+71.139)<.12&&b>86&&b<88
     lampPost(a,height(a,atSteps?88.492:b)-.081,atSteps?88.492:b,Math.atan2(dz*t,-dx*t))
    }
    }
    if(i%2===0)B(x,height(x,z)+dep+.008,z,.093,.009,l-.21,paint,'flat',height(x-dx*.5,z-dz*.5)-height(x+dx*.5,z+dz*.5),sy)
   }
  }
 }
 flush('Road furniture',true,89)
 // Park retaining lips and grass beds. Keep paths across each garden.
 for(let [x,z,w,dpth] of d.parks){
   for(let ix=x+1;ix<x+w-1;ix+=2)for(let iz=z+1;iz<z+dpth-1;iz+=2){
    if(Math.abs(ix-x-w/2)<1.51||Math.abs(iz-z-dpth/2)<1.51)continue
    let h=height(ix,iz)
    B(ix,h-.216,iz,2.015,.248,2.014,pick([0x8b9d55,0x73884d,0x849455,0x92a659]),'garden',height(ix,iz-.5)-height(ix,iz+.5),0,height(ix+.5,iz)-height(ix-.5,iz))
    verge(ix,h-.088,iz)
    if(rand()>.913){
      let bush=rand()*.42+.34
      shrub(ix,h-.092,iz,bush,bush*1.317,bush,pick([0x537637,0x466a42,0x728e4a]))
    }
   }
 }
 flush('Garden courts',true,89)
}
export function coastline(){
 const border=[[-260,-209],[298,-209],[298,186],[-260,186],[-260,120],[-80,120],[-80,60],[-260,60],[-260,-209]]
 for(let i=1;i<border.length;i++){
  let [x,z]=border[i-1],[u,w]=border[i],dx=Math.sign(u-x),dz=Math.sign(w-z),n=Math.ceil(Math.hypot(u-x,w-z)/2)
  let step=Math.hypot(u-x,w-z)/n,angle=Math.atan2(dx,dz)
  for(let j=0;j<n;j++){
   let xx=mix(x,u,(j+.5)/n),zz=mix(z,w,(j+.5)/n),y=height(xx,zz)
   if(Math.abs(xx+164)<3.12&&(zz===60||zz===120))continue
   if(xx===-80&&zz>76&&zz<104)continue
   B(xx,y-6.11,zz,.71,12,step+.036,0x948573,'brick',0,angle)
   B(xx,y+.017,zz,.884,.28,step+.024,0xe0cdb2,'stone',0,angle)
   if(Math.abs(zz-186)<.01&&[-208,1.5,207].some(x=>Math.abs(xx-x)<1.237))continue
   C(xx,y+.515,zz,.056,1.012,iron,'metal')
   for(let h of [.481,.991])B(xx,y+h,zz,.061,.064,step+.012,iron,'metal',0,angle)
  }
 }
 flush('Sea walls',true,85)
}
