// Curved pan tiles follow the pitch to the ridge. The corner sweep acts
// only on the final part of a hip, leaving a long straight line at eye level.
import {T,v,pi,scene,obj,B,C,S,solid,line,instance as I,practical} from './engine.js'
const slate=0x405258,tile=0x4f5960,edge=0x1e2d34,soffit=0x44302a,red=0x64342c,gilt=0xca9d58
const ceramic=new T.MeshStandardMaterial({vertexColors:true,roughness:.464,metalness:.11,side:T.DoubleSide})
function face(){
 const p=[],c=[],ids=[],col=new T.Color()
 function pt(o,paint,k=1){
  p.push(o.x,o.y,o.z);col.set(paint).multiplyScalar(k);c.push(col.r,col.g,col.b)
  return p.length/3-1
 }
 const diamond=(a,b,c,d)=>ids.push(a,c,b,b,c,d)
 const before=()=>p.length/3
 function finish(name,x,z,radius){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
  geo.setIndex(ids);geo.computeVertexNormals()
  const shell=obj(geo,ceramic,0,0,0);shell.name=name;shell.userData.detail=[x,z,radius]
  return shell
 }
 return {pt,diamond,before,finish}
}
export function rakedRoof(x,y,z,w,d,inset,rise,sweep=.61,key=0,lid=true){
 const mesh=face(), {pt,diamond,before}=mesh,distant=face()
 const N=8
 for(let side=0;side<4;side++){
  const front=side%2===0,sign=side<2?1:-1,L=front?w:d,D=front?d:w
  const dir=front?[sign,0]:[0,sign],normal=front?[0,-sign]:[sign,0]
  function point(u,t,dy=0,off=0){
   const roll=Math.pow(Math.abs(u),9)
   const overhang=sweep*(1-t)*(1-t)*roll
   const a=u*(L/2-inset*t),b=D/2-inset*t+off
   let h=y+rise*t*(.394+.606*t)+overhang
   return v(x+a*dir[0]+b*normal[0],h+dy,z+a*dir[1]+b*normal[1])
  }
  // The distant version preserves the fascia and corner sweep, without
  // tessellating every individual tile at a fraction of a pixel.
  const samples=Math.max(14,Math.ceil(L/.716))
  for(let i=0;i<=samples;i++){
    const u=2*i/samples-1
    for(let j=0;j<=4;j++){
      const id=distant.pt(point(u,j/4,.018),tile,.847)
      if(i*j)distant.diamond(id-14,id-1,id-13,id)
    }
    for(let j=0;j<=4;j++){
      const id=distant.pt(point(u,j/4,-.149),soffit,.798)
      if(i*j)distant.diamond(id-14,id-13,id-1,id)
    }
    for(let j=0;j<3;j++){
      const id=distant.pt(point(u,0,[.029,-.195,-.279][j],.017),[edge,edge,gilt][j])
      if(i*j)distant.diamond(id-14,id-1,id-13,id)
    }
  }
  const count=Math.ceil(L/.205)
  // One continuous barrel profile per pan. Wrapped tangents at each ridge
  // keep the silhouette coherent from the upper gallery.
  for(let k=0;k<=count*4;k++){
   const u=2*k/(count*4)-1
   let crown=[.053,.009,-.007,.009][k%4]
   for(let j=0;j<=N;j++){
    let t=j/N
    let color=k%4===0?tile:slate
    const k0=.924+.082*Math.sin(Math.floor(k/4)*3.642)+.031*Math.cos(t*4.35)
    let id=pt(point(u,t,crown),color,k0)
    if(k*j)diamond(id-N-2,id-1,id-N-1,id)
   }
  }
  // A shaded underside, a gold line above the rafter ends and a deep fascia.
  const n=Math.ceil(L/.409),raise=key===1?.078:.139
  for(let i=0;i<=n;i++){
   let u=i/n*2-1
   for(let j=0;j<=N;j++){
    let t=j/N
    let id=pt(point(u,t,-raise),soffit,.844+.132*(i%2))
    if(i*j)diamond(id-N-2,id-N-1,id-1,id)
   }
  }
  for(let [top,bottom,clr,over] of [[.034,-.032,key?0x988254:0xb7a687,.023],[-.033,-.192,edge,.014],[-.189,-.242,gilt,.004],[-.239,-.279,red,.018]]){
   for(let i=0;i<=n;i++){
    const u=i/n*2-1
    let a=pt(point(u,0,top,over),clr)
    let b=pt(point(u,0,bottom,over),clr)
    if(i)diamond(a-2,a,b-2,b)
   }
  }
  // Rafters are solid and extend past the lip of the fascia.
  for(let i=1;i<n;i++){
   const u=i/n*2-1
   const a=point(u,0,-.277,-.086),b=point(u,.666,-.31,-.005),e=point(u,0,-.265,.036)
   line(a.toArray(),b.toArray(),.056,i%3?red:soffit,'wood',true)
   line(a.toArray(),e.toArray(),.051,0x91613f,'metal',true)
  }
  // The diagonals and the strand of half-round end caps finish independently.
  for(let j=0;j<N;j++){
   const a=point(-1,j/N,.097),b=point(-1,(j+1)/N,.097)
   line(a.toArray(),b.toArray(),.102,edge,'metal')
  }
  for(let i=0;i<=count;i+=2){
   const u=i/count*2-1,q=point(u,0,.011,.041)
   C(q.x,q.y,q.z,.043,.096,0x827766,'metal',pi/2,front?0:pi/2)
  }
  const tail=point(-1,0,.089),h=key?.162:.223
  S(tail.x,tail.y+.046,tail.z,h,h*1.74,h,0xa28655,'metal')
  const mid=point(0,0,-.343,-.42)
  B(mid.x,mid.y,mid.z,front?w-.735:.172,.198,front?.172:d-.735,soffit,'wood')
 }
 const close=mesh.finish('Guildhall • cambered ceramic eaves',x,z,227)
 const far=distant.finish('Guildhall • distant eaves',x,z,227)
 const roof=new T.LOD()
 for(const [s,distance] of [[close,0],[far,68]]){
  delete s.userData.detail
  s.geometry.translate(-x,-y,-z)
  roof.addLevel(s,distance,.1)
 }
 roof.name='Guildhall • clay roofs';roof.position.set(x,y,z);roof.userData.detail=[x,z,227];scene.add(roof)
 if(lid)B(x,y+rise-.21,z,w-2*inset+.029,.403,d-2*inset+.062,soffit,'wall')
}
export function gableFront(x,y,z,w,d,h){
 const r=w*.5,ang=Math.atan2(h,r),length=Math.hypot(h,r)
 const g=new T.BufferGeometry()
 const pts=[],indices=[],uv=[]
 for(let side of [-1,1]){
  let k=pts.length/3
  const t=z+side*d*.5
  pts.push(x-r,y,t,x+r,y,t,x,y+h,t)
  uv.push(0,0,w*.44,0,w*.22,h*.44)
  if(side>0)indices.push(k,k+1,k+2)
  else indices.push(k,k+2,k+1)
  for(let u of [-1,1]){
   B(x+u*r*.5,y+h*.5,t+.102*side,length+.571,.238,.261,red,'wood',0,0,-u*ang)
   B(x+u*r*.5,y+h*.5-.17,t+.077*side,length-.317,.084,.318,gilt,'metal',0,0,-u*ang)
  }
  B(x,y+.081,t+.138*side,w,.174,.258,red,'wood')
  B(x,y+h*.46,t+.126*side,.127,h*.905,.227,red,'wood')
  for(let i=1;i<=8;i++){
   let a=i*pi/8,b=a-pi/8
   line([x+w*.156*Math.cos(a),y+.044+h*.498*Math.sin(a),t+.154*side],[x+w*.156*Math.cos(b),y+.044+h*.498*Math.sin(b),t+.154*side],.076,red,'metal')
  }
  practical(x,y+.866,t+.528*side,0xffb44c,28,6.916,.184,.264)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals()
 obj(g,new T.MeshStandardMaterial({color:0xffe9ba,roughness:.711}),0,0,0)
 for(let side of [-1,1]){
  B(x+side*r*.51,y+h*.503+.176,z,length+.97,.286,d+1.032,slate,'tile',0,0,-side*ang)
  for(let i=0;i<Math.floor(d*4)+3;i++){
   const t=z-d*.5-.277+.246*i
   line([x,y+h+.291,t],[x+side*(r+.388),y+.167,t],.05,edge,'metal')
  }
 }
 B(x,y+h+.351,z,.286,.277,d+1.383,0xa7864a,'metal')
}
