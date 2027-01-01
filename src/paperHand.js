// A two-sided pinch on the lower corner of the print. Dimensions in mm.
// Coordinates are on the unfolded card. The photograph is on the -Z face.
// Build in one hand, then reflect the completed mesh across the card.
import {sheet,inkMaterial,curve,fade,sin,cos,tint,gauss,section,mix,clamp} from './drawing.js'

const X=140,Y=-122,Z=-22,theta=.392,slope=.479
export function gripFrame(euler,side){
 return euler.set(slope,0,theta*side,'ZXY')
}
export function gripAnchor(out,side){
 return out.set(side*X,Y,Z)
}

export function paperHand(parent,side,skin){
 const g=sheet(),c=cos(theta),s=sin(theta),zones=[]
 const onPalm=(x,y,z)=>[X+c*x-s*y,Y+s*x+c*y,Z+z]
 const base=tint(skin,.97),nail=tint(0xffded0,.987)
 // Heel, metacarpals, arch of the knuckles. Roll the heel into the forearm.
 g.ring([
  [-8,20.5,15,0,-4.16],[-3,23.3,17.6,0,-1.56],[0,24,18,0,0],[5,24.33,18.32,0,2.6],
  [12,25,18.6,0,6.24],[24,28,19,-1,14],[38,32.5,19.5,-1,23],
  [52,35,17.5,-.4,32],[63,35.7,16,0,38.5],[72,35.3,14.2,-.25,40.5],
  [79,34.5,12.6,-.6,40.6],[85,32,10.4,-.6,40.3],[89,23,8,0,39.8],[93,13,4,0,39.7],[94,0,0,0,39.7]
 ],skin,42,38,([x,y,z],a)=>{
   const dorsal=fade(.05,.74,cos(a)),dip=gauss(y-69,24)
   const tendon=cos(2*Math.PI*(x/(.7+.3*fade(0,71,y))+8.5)/17.8)*dorsal*gauss(y-57,30)
   const tilt=(z-.519*y)*fade(38,7,y)
   const coord=onPalm(x,y-.004*x*x*fade(40,80,y)-sin(slope)*tilt,z-.0038*x*x*dip+.83*tendon+(cos(slope)-1)*tilt)
   return [...coord,tint(base,.972+.026*tendon+.045*dorsal-.098*gauss(y-79,8))]
 })
 zones.push({end:g.count()})
 // Each row describes a cross-section [y,width,depth,x,z]. The last few
 // sections flatten under pressure. Fingernails and creases follow the skin.
 function digit(rows,front,width,nailY,nailLength,folds,press=true){
   const n=rows.length-1
   const point=(row,angle)=>{
    const [y,w,d,x,z]=row
    const out=cos(angle)*front
    let h=z+out*d
    if(press)h=front>0?Math.max(.115,h):Math.min(-.772+12*fade(-68.5,-91,y),h)
    return [x+w*sin(angle),y,h]
   }
   g.ring(rows,skin,24,4*n,([x,y,z],a,v)=>{
     const [xx,,zz]=point(curve(rows,v),front>0?a:Math.PI-a)
     const tone=.975+.039*front*cos(a)-.081*gauss(v-.1,.22)-.026*gauss(v-.81,.07)
     return [xx,y,zz,tint(base,tone)]
   })
   // Evaluate the same loft at a height, including the rounded tip.
   const at=(y,a,z)=>{
     let lo=0,hi=1
     for(let k=0;k<13;k++){
       const f=(lo+hi)*.5
       if(curve(rows,f)[0]<y)lo=f;else hi=f
     }
     const v=point(curve(rows,(lo+hi)*.5),a)
     v[2]+=front*z
     return v
   }
   g.patch(10,11,(u,v)=>{
     const r=u*2-1,e=v*2-1
     const y=nailY+nailLength*(v-.5)-r*r*(.96*e-.143)
     return at(y,r*width*(1-.15*Math.pow(e,4)),.21+.28*(1-r*r))
   },(u,v)=>tint(nail,.869+.07*v+.091*fade(.813,.904,v)),front<0)
   const line=(y,a,b,rad,amt,dark)=>{
     const outline=[]
     for(let j=0;j<=9;j++){
       const f=j/9
       outline.push(at(y+amt*(f-.43)**2,a+(b-a)*f,.145))
     }
     g.strand(outline,t=>rad*(.2+.8*sin(t*Math.PI)),tint(skin,dark),11,5)
   }
   for(const y of folds){
     line(y,-.625,.486,.588,2.79,.624)
     line(y-1.92,-.31,.421,.348,2.19,.735)
   }
   line(nailY-nailLength*.5,-width*.79,width*.79,.39,2.7,.733)
   zones.push({end:g.count(),rows})
 }
 // Opposing thumb pad on the photograph. The two hands are deliberately
 // offset by a few mm, leaving the middle of the image unobstructed.
 const b=side<0?3:-1
 digit([
  [-126,1.8,2,136,-19],[-119,10.8,10,132,-19.2],[-108,18.9,16.7,123,-18],
  [-98,20.5,19.4,115.2,-16.4],[-87,18.15,17.8,108.4,-16.8],
  [-79,14.4,14.3,102.4,-17.6],[-73,11.81,11.8,98,-17.9],[-62,10.5,10,94,-15],
  [-56+b,11,10.1,92,-12.5],[-47+b,10.6,9.97,88,-10.5],
  [-41+b,9.8,9.1,86,-9.77],[-37+b,7.74,7.3,85.5,-9.59],
  [-34+b,4.36,4.45,85,-9.71],[-33+b,0,0,85,-9.71]
 ],-1,.681,-45+b,13.5,[-58+b])
 // Supports on the back. The pinky curls around the outside of the stock.
 function pad(x,y,z,w,mid,tip,knuckle,dip,offset,press=true){
    const [mx,my,mz]=mid,[tx,ty,tz]=tip,[dx,dy,dz]=dip
    const shift=side>0?offset:0
    const rows=[
     [y-17,w*.42,w*.42,x+6,z-3.2],[y-6,w*1.22,w*1.06,x+2.1,z-1.2],
     [y,w*1.16,w*1.04,x,z],[(y+my)*.5,w*1.029,w*.976,(x+mx)*.5,(z+mz)*.5+1.2],
     [my-4,w*.974,w*.979,mx+1.1,mz+.99],[my,w*1.015,w,mx,mz],
     [my+5,w*.949,w*.942,mx-1.75,mz-.94],
     [dy-3,w*.855,w*.883,dx+.82,dz+.48],[dy,w*.923,w*.87,dx,dz],
     [dy+4,w*.886,w*.86,dx-.98,dz-.522],
     [ty-9,w*.852,w*.849,tx+.88,tz+.121],[ty-5,w*.79,w*.744,tx+.37,tz],
     [ty-2,w*.595,w*.551,tx+.16,tz],[ty-.37,w*.304,w*.297,tx,tz],
     [ty,0,0,tx,tz]
    ]
    for(let r of rows){
      const d=fade(y,ty,r[0])
      if(!press){
       r[2]*=1+.1*gauss(r[0]-dy,6)
       r[4]=mix(z,tz,fade(y+3,ty-1,r[0]))
      }
      r[0]+=shift*d;r[3]+=knuckle*d
    }
    digit(rows,1,.674,ty-10+shift,10.4,[my+shift*fade(y,ty,my),dy+shift*fade(y,ty,dy)],press)
 }
 pad(87.7,-62.6,15.9,8.99,[76.7,-33,12.5],[66.9,7,7.23],-.8,[70.2,-13,8.45],-3.6)
 pad(102,-54,18.3,9.19,[93,-21,12.58],[84.2,17,7.36],-.93,[87.8,-3.5,8.49],-3)
 pad(118.6,-48.5,17.1,8.61,[110.7,-19.4,12.19],[102.35,12.8,6.94],-.64,[105.5,-5.5,8.12],-1.8)
 pad(135,-51.5,14.8,7.46,[125.2,-31.3,12.36],[115.4,-3.77,1.35],-.1,[120.5,-20,4.17],-2.35,false)
 const grip=g.build(parent,'Corner grip',inkMaterial('hand',{light:.229,rim:.091,edge:.623}))
 grip.geometry.translate(-X,-Y,-Z).rotateZ(-theta).rotateX(-slope)
 if(side<0)openPalm(grip,zones)
 grip.userData.parts=zones.map(z=>z.end)
 grip.scale.x=side
 return grip
}
// The right hand unfurls from the same skin as the reading pose. Each finger
// has its own extension and splay, with the nail moving on its last joint.
// The palm opens about the wrist centre and pronation comes from the arm.
function openPalm(mesh,zones){
 const geo=mesh.geometry,rest=geo.attributes.position,open=rest.clone(),loose=rest.clone()
 const co=cos(slope),si=sin(slope),c=cos(theta),s=sin(theta)
 let start=0
 for(const [j,{end,rows}] of zones.entries()){
   for(let i=start;i<end;i++){
     const x=rest.getX(i),y=rest.getY(i),z=rest.getZ(i)
     const v=y*co-z*si,px=X+c*x-s*v,py=Y+s*x+c*v,pz=Z+y*si+z*co
     if(!rows){
       const w=fade(10,87,y)
       open.setXYZ(i,x,y-w*2,z+2*w)
       continue
     }
     const [,,,cx,cz]=section(rows,py)
     const a=px-cx,b=pz-cz
     const k=j-2
     // Release pressure on the two faces before sliding past the edge.
     const lift=k<0?-6.4*fade(-95,-45,py):2.8*fade(-62,-9,py)
     loose.setXYZ(i,x,y+lift*si,z+lift*co)
     if(k<0){
       const t=clamp((py+126)/(rows.at(-1)[0]+126))
       open.setXYZ(i,-6-58*t+.81*a,3+95*t+.424*a,-4.4-3.61*t+b*.96)
     }else{
       const bottom=[-62.6,-54,-48.5,-51.5][k]
       const f=(py-bottom)/(rows.at(-1)[0]-bottom),t=clamp(f)
       const spread=(k-1.56)*(17.48+4.58*t)
       const h=[84,87,83,75][k]+f*[76,82,76,63][k]
       const flex=[-.8,1,1.85,.26][k]+3.33*sin(t*3.14)-5.6*t
       open.setXYZ(i,spread+a,h,b+flex)
     }
   }
   start=end
 }
 // Recompute normals on the second shape. Preserve the closed pose's
 // welded crown seams by transferring the change in its unwelded normals.
 const probe=geo.clone()
 probe.computeVertexNormals()
 const n0=probe.attributes.normal.clone()
 probe.setAttribute('position',open);probe.computeVertexNormals()
 const n=probe.attributes.normal,original=geo.attributes.normal
 for(let i=0;i<n.array.length;i++)n.array[i]+=original.array[i]-n0.array[i]
 probe.normalizeNormals()
 geo.morphAttributes.position=[open,loose]
 geo.morphAttributes.normal=[n,original.clone()]
 mesh.updateMorphTargets()
}
