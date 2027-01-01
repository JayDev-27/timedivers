import {speaking} from './dialogue.js'
// Extra controls for the supplied mesh in studio close-ups. All positions in
// the face shader are bind-space millimetres, independent of the actor's pose.
import {T,clamp,v} from './engine.js'
const shapes={value:new T.Vector4()}
export function expression(t,{link=0,talk=0,smile=0,blink}={}){
 const phase=(t+.26*Math.sin(t*.9))%4.21
 shapes.value.set(blink??clamp(1-Math.abs(phase-1.487)/.107),talk,smile,link)
}
export function animateFace(shader){
 const head='varying vec3 original;\nuniform vec4 act;\n'
 shader.uniforms.act=shapes
 shader.vertexShader=head+shader.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  original=position*1000.;
  if(original.z>12. && original.y>1620.){
   float x=abs(original.x);
   float lid=smoothstep(9.,16.,x)*(1.-smoothstep(54.,62.,x));
   float crease=1710.+.063*(x-32.);
   lid*=1.-smoothstep(5.4,18.,abs(original.y-crease));
   // Open up the iris just enough to read from the group camera.
   float extent=1.-smoothstep(7.5,17.,abs(original.y-crease));
   transformed.y+=(original.y-crease)*lid*.001*(.294*extent*(1.-act.x)-.956*act.x);
   transformed.y+=.0038*act.z*smoothstep(4.,18.,x)*(1.-smoothstep(21.,36.,x))*(1.-smoothstep(3.,14.,abs(original.y-1654.)));
   transformed.y-=.0042*act.y*smoothstep(0.,24.,1657.-original.y)*(1.-smoothstep(8.,52.,x));
  }
 `)
 shader.fragmentShader=head+shader.fragmentShader.replace('#include <opaque_fragment>',`
  if((abs(original.x)>638.||original.y>1572.)&&original.y>1300.){
    outgoingLight*=vec3(1.068,1.025,.886);
    outgoingLight+=vec3(.067,.043,.021);
  }
  if(original.y>1630. && original.z>23.){
    float x=abs(original.x), y=original.y;
    float crease=1710.+.063*(x-32.);
    vec2 uv=vec2(x-32.47,(y-1711.)*1.083);
    float iris=length(uv);
    float eye=(1.-smoothstep(4.46,6.22,iris))*act.w;
    float hit=(1.-smoothstep(1.,2.,length(uv-vec2(sign(original.x)*2.21,1.42))));
    vec3 gold=vec3(1.54,.538,.033)*(.47+smoothstep(2.7,4.34,iris)*.69);
    gold*=.112+.888*smoothstep(1.26,2.19,iris);
    outgoingLight=mix(outgoingLight,gold+hit*2.9,eye*(1.-act.x));
    outgoingLight+=vec3(1.67,.483,.020)*.286*exp(-iris*.164)*act.w*(1.-act.x);
    if(x<24.&&y<1667.){
      float across=x/(16.7+2.84*act.z),lip=1654.12+.26*act.z*across*across;
      float h=(.477+5.56*act.y)*sqrt(max(0.,1.-across*across));
      float center=y-lip+act.y*1.6;
      float fill=(1.-smoothstep(h-.26,h+.6,abs(center)))*(1.-smoothstep(.849,1.04,across));
      vec3 inside=mix(vec3(.031,.005,.012),vec3(.33,.064,.059),1.-smoothstep(-h,-h*.15,center));
      inside=mix(inside,vec3(.834,.745,.648),smoothstep(h-.94,h-.246,center)*smoothstep(1.9,3.82,h));
      outgoingLight=mix(outgoingLight,inside,fill*.91);
    }
  }
  #include <opaque_fragment>`)
}
// A fixed contact point is agreed by the two rig solvers. Work in the actor's
// coordinate space so the high five can be staged at any yaw in the room.
const off=v(),target=v(),axis=v(),pole=v(),elbow=v(),unit=v(),from=v()
const inv=new T.Quaternion(),orientation=new T.Quaternion(),mix=new T.Quaternion()
const palm=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(v(0,1,0),v(0,0,-1),v(-1,0,0)))
function reach(actor,k){
 const b=actor.bones,base=b[10],fore=b[11],hand=b[12]
 // A local chain includes the shoulder roll from the idle animation.
 const root=actor.group
 root.updateMatrixWorld(true)
 root.worldToLocal(base.getWorldPosition(off))
 base.parent.getWorldQuaternion(inv).invert().multiply(root.quaternion)
 target.set(.218,1.486,.411)
 // Send the arm up, then forward, with a short palm strike at the end.
 const prep=Math.sin(Math.PI*k)
 target.z-=.143*prep
 target.y-=.178*prep
 target.x+=.045*prep
 axis.subVectors(target,off)
 const a=fore.position.length(),d=hand.position.length(),l=Math.min(axis.length(),a+d-.0006)
 axis.normalize()
 const m=(a*a+l*l-d*d)*.5/l,h=Math.sqrt(Math.max(0,a*a-m*m))
 pole.set(.311,-1,-.319).addScaledVector(axis,-axis.dot(pole)).normalize()
 elbow.copy(axis).multiplyScalar(m).addScaledVector(pole,h)
 orientation.setFromUnitVectors(from.copy(fore.position).normalize(),unit.copy(elbow).normalize())
 mix.copy(inv).multiply(orientation)
 const f=clamp(k*1.6)
 base.quaternion.slerp(mix,f)
 inv.copy(orientation).invert()
 orientation.setFromUnitVectors(from.copy(hand.position).normalize(),unit.copy(axis).multiplyScalar(l).sub(elbow).normalize())
 fore.quaternion.slerp(mix.copy(inv).multiply(orientation),f)
 hand.quaternion.slerp(mix.copy(orientation).invert().multiply(palm),f)
}
// Driver for the outdoor jacket pocket. Solve in the same local chain as
// the handshake and swing the elbow outward so the cuff clears the hip.
function pocket(actor,k){
 const b=actor.bones,base=b[10],fore=b[11],hand=b[12]
 const root=actor.group
 root.updateMatrixWorld(true)
 root.worldToLocal(base.getWorldPosition(off))
 base.parent.getWorldQuaternion(inv).invert().multiply(root.quaternion)
 axis.set(.206,1.061,.087).sub(off)
 const a=fore.position.length(),d=hand.position.length(),l=Math.min(axis.length(),a+d-.0006)
 axis.normalize()
 const m=(a*a+l*l-d*d)*.5/l,h=Math.sqrt(Math.max(0,a*a-m*m))
 pole.set(1,-.18,-.58).addScaledVector(axis,-axis.dot(pole)).normalize()
 elbow.copy(axis).multiplyScalar(m).addScaledVector(pole,h)
 orientation.setFromUnitVectors(from.copy(fore.position).normalize(),unit.copy(elbow).normalize())
 base.quaternion.slerp(mix.copy(inv).multiply(orientation),k)
 inv.copy(orientation).invert()
 orientation.setFromUnitVectors(from.copy(hand.position).normalize(),unit.copy(axis).multiplyScalar(l).sub(elbow).normalize())
 fore.quaternion.slerp(mix.copy(inv).multiply(orientation),k)
 inv.copy(orientation).invert()
 orientation.setFromUnitVectors(from.set(1,0,0),unit.set(-.49,-.84,.12).normalize())
 hand.quaternion.slerp(mix.copy(inv).multiply(orientation),k)
}
export function positionActor(actor,shade,t,x,y,z,a,opts={}){
 const {turn=0,lean=0,tilt=0,reach:k=0}=opts
 const b=actor.bones
 actor.group.position.set(x,y-.006,z)
 actor.group.rotation.y=a
 shade.position.set(x,y+.013,z);shade.rotation.y=a
 actor.group.visible=shade.visible=true
 b[1].rotation.x+=.153*lean
 b[2].rotation.y+=turn*.138
 b[3].rotation.x+=lean
 b[3].rotation.y+=turn
 b[3].rotation.z+=tilt
 expression(t,{...opts,talk:speaking('cheng',opts.talk||0)})
 if(k>0)reach(actor,k)
 else if(opts.pocket)pocket(actor,opts.pocket)
}
