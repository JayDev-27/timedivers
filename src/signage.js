// Profiled letters on a solid back plate. Glyphs come from tools/signage.py.
import {T,obj,nocturne} from './engine.js'
import outlines from './outlines.js'
const dies=new Map(),faces=new Map()
function cut(text,space){
 const key=text+'@'+space
 if(!dies.has(key)){
  let cursor=0,shapes=[]
  const names=['moveTo','lineTo','quadraticCurveTo','bezierCurveTo']
  for(let c of text){
   const [advance,commands]=outlines[c]
   let p=new T.ShapePath()
   for(let [op,...args] of commands){
    if(op===4){p.currentPath.closePath();continue}
    const xy=args.map((x,i)=>.001*(x+(i%2===0?cursor:0)))
    p[names[op]](...xy)
   }
   if(commands.length)shapes.push(...p.toShapes())
   cursor+=advance+space
  }
  const g=new T.ExtrudeGeometry(shapes,{depth:.112,bevelEnabled:true,bevelThickness:.006,bevelSize:.004,bevelSegments:1,curveSegments:4})
  g.center();g.computeBoundingBox()
  const {x,y,z}=g.boundingBox.getSize(new T.Vector3())
  g.scale(1/x,1/y,1/z);g.computeBoundingSphere()
  dies.set(key,g)
 }
 return dies.get(key)
}
export function relief(x,y,z,w,h,d,text,paint,yaw=0,space=49,power=.444){
 const key=paint+':'+power
 if(!faces.has(key)){
  const m=new T.MeshStandardMaterial({color:paint,metalness:.052,roughness:.391})
  m.onBeforeCompile=s=>{
   s.uniforms.signLight=nocturne
   s.uniforms.signWatts={value:power}
   s.fragmentShader='uniform float signLight, signWatts;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight+=diffuseColor.rgb*(.074+signLight*signWatts);
    #include <opaque_fragment>`)
  }
  faces.set(key,m)
 }
 const o=obj(cut(text,space),faces.get(key),x,y,z)
 o.rotation.y=yaw;o.scale.set(w,h,d);o.name='Raised lettering • '+text
 o.userData.detail=[x,z,Math.min(158,Math.max(w*23,54))]
 return o
}
