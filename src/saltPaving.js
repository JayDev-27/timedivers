import {T,mats,obj} from './engine.js'
import {kerb,middle,apron} from './saltCurve.js'
import {stream} from './sprigs.js'

// A continuous, jointed apron on either side of a narrower asphalt surface.
// Top faces follow the camber, so slab corners also stay on grade at kerb cuts.
export function paveSaltStreet(height){
 const r=stream(34919),pick=a=>a[Math.floor(r()*a.length)]
 const clay=[0xd69a8d,0xd9977f,0xdfa689,0xd59885,0xe1ab95,0xc08a76,0xdaa592]
 const limestone=[0xe8dac7,0xd7cabb,0xe0d0be,0xefe0cc]
 const grout=0x786359
 const colour=new T.Color()
 function tiles(key){
  let xyz=[],uv=[],rgb=[],index=[]
  const size=key==='road'?4.7:3.1
  function point(p){
   xyz.push(...p)
   uv.push(p[0]/size,-p[2]/size);rgb.push(colour.r,colour.g,colour.b)
  }
  function quad(a,b,c,d,tint,side=1){
   const i=xyz.length/3
   colour.set(tint)
   point(a);point(b);point(c);point(d)
   if(side>0)index.push(i,i+1,i+2,i+1,i+3,i+2)
   else index.push(i,i+2,i+1,i+2,i+3,i+1)
  }
  function build(name){
   const geo=new T.BufferGeometry()
   for(const [attr,values,stride] of [['position',xyz,3],['color',rgb,3],['uv',uv,2]])geo.setAttribute(attr,new T.Float32BufferAttribute(values,stride))
   geo.setIndex(index);geo.computeVertexNormals()
   const mat=mats[key].clone()
   mat.vertexColors=true
   const mesh=obj(geo,mat,0,0,0,false)
   mesh.name=name
   return mesh
  }
  return {quad,build}
 }
 const road=tiles('road'),stone=tiles('stone')
 const h=x=>height(x,6)
 function pos(x,side,dist,y,slope=true){
  const z=kerb(x,side)+dist*side
  const rise=slope?apron(x,kerb(x,side)+side*Math.max(.0001,dist)):0
  return [x,h(x)+y+rise,z]
 }
 function band(u,w,side,near,far,col,y,slope=true){
  stone.quad(pos(u,side,near,y,slope),pos(u,side,far,y,slope),
   pos(w,side,near,y,slope),pos(w,side,far,y,slope),col,side)
 }
 for(let j=-136;j<280;j++){
  const n=j> -20&&j<52?3:1
  for(let k=0;k<n;k++){
   let a=j+k/n,b=j+(k+1)/n
   road.quad(pos(a,-1,.012,-.115,false),pos(a,1,.012,-.115,false),pos(b,-1,.012,-.115,false),pos(b,1,.012,-.115,false),0xc5b8ad)
  }
  for(let s of [-1,1]){
   const edge=(x)=>s>0?12.177-kerb(x,s):kerb(x,s)+.01
   // Drop, mitred stone and recessed cement water table.
   for(let k=0;k<n;k++){
    const a=j+k/n,b=j+(k+1)/n
    stone.quad(pos(a,s,0,0),pos(a,s,0,-.125,false),pos(b,s,0,0),pos(b,s,0,-.125,false),0xb7a994,-s)
    const tile=k===n-1?.004:0
    band(a+(k===0?.004:0),b-tile,s,0,.218,limestone[(j+144)%4],.003)
    band(a,b,s,-.635,.001,0x797064,-.111,false)
    let bevel=(j%2===0&&k===0)?.009:0
    band(a+bevel,b-(j%2!==0&&k===n-1?.009:0),s,-.619,-.013,limestone[(Math.floor(j/2)+144)%4],-.104,false)
    // Dark joints under the pavers, including the partial row against each facade.
    const end=x=>pos(x,s,edge(x),-.018)
    const inner=x=>pos(x,s,.208,-.018)
    stone.quad(inner(a),end(a),inner(b),end(b),grout,s)
    band(a,b,s,.229,.338,0xe2c8aa,.0015)
   }
   for(let row=0;row<11;row++){
    const u=.351+row*.564
    if(u>=Math.max(edge(j),edge(j+1))-.008)break
    const v=u+.553
    function sample(x,dist){
     const offset=Math.min(dist,edge(x))
     return pos(x,s,offset,.0012)
    }
    for(let k=0;k<2;k++){
     const a=j+.005+k*.5,b=a+.49
     if(edge(a)<u&&edge(b)<u)continue
     stone.quad(sample(a,u),sample(a,v),sample(b,u),sample(b,v),pick(clay),s)
    }
   }
  }
 }
 road.build('Salt Street • asphalt')
 stone.build('Salt Street • sandstone gutter and terracotta')
 const paint=tiles('stone')
 // Worn cream crossing paint. Opposite edges follow the bend independently.
 for(let x of [-68,-16.85,20,62,172,279]){
  for(let i=0;i<8;i++){
   const corner=(u,t)=>[u,h(u)-.098,middle(u)+(kerb(u,1)-middle(u))*t]
   const a=x-1.18,b=x+1.18,t=(i-3.5)*.211
   paint.quad(corner(a,t-.054),corner(a,t+.054),corner(b,t-.054),corner(b,t+.054),0xfff7d9)
  }
 }
 for(let i=-132;i<280;i+=3.84){
  if([-68,-17,0,20,62,172,280].some(x=>Math.abs(i-x)<3.9)||Math.abs(i)<30)continue
  let a=i-.775,b=i+.775
  const dash=(x,t)=>[x,h(x)-.108,middle(x)+t]
  paint.quad(dash(a,-.053),dash(a,.053),dash(b,-.053),dash(b,.053),0xffedba)
 }
 for(let s of [-1,1])for(let i=7;i<34;i+=.5){
  if(i>=18&&i<22)continue
  const point=x=>pos(x,s,-.717,-.106,false),other=x=>pos(x,s,-.782,-.106,false)
  paint.quad(other(i),point(i),other(i+.5),point(i+.5),0xfab74c,s)
 }
 paint.build('Salt Street • crossings')
}
