import {T,obj,texture} from './engine.js'
// Batch hundreds of individual contact prints without one material per cover.
export function newsprint(){
 const p=[],uv=[],idx=[]
 function print(x,y,z,w,h,ry,number){
  const sn=Math.sin(ry),cs=Math.cos(ry),i=p.length/3
  const k=number%24,u=(k%4)/4,v=1-Math.floor(k/4)/6
  for(let b of [0,1])for(let a of [0,1]){
   p.push(x+cs*w*(a-.5),y-h*(b-.5),z-sn*w*(a-.5))
   uv.push(u+.004+.242*a,v-.004-.1587*b)
  }
  idx.push(i,i+2,i+1,i+1,i+2,i+3)
 }
 function finish(name,x,z,within=22){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  const m=new T.MeshStandardMaterial({map:texture('assets/runtime/contact-print.jpg'),roughness:.464})
  const o=obj(g,m,0,0,0,false);o.name=name;o.userData.detail=[x,z,within]
  return o
 }
 return {print,finish}
}
