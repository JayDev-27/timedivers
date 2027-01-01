// Verify the actual animated vertices against the two faces of the print.
// Both arms and the reader work in mm locally, with metre-scale world roots.
process.env.PARAM='?reader'
require('./chrome.cjs')(async({p,assert})=>{
 const report=await p.evaluate(()=>{
  const {lu}=game.team,card=lu.paper.holder
  const point=card.position.clone(),other=point.clone(),axis=point.clone()
  const right=lu.arms[0].hand.quaternion.clone()
  const tally={poses:0,grips:0,pressed:0,clearance:999,contact:0,wrist:0,lift:0,step:0,join:0,eyes:[999,0],chin:[999,0],errors:[]}
  const check=(test,label)=>{if(!test&&tally.errors.length<10)tally.errors.push(label)}
  const note=(arr,v)=>{arr[0]=Math.min(arr[0],v);arr[1]=Math.max(arr[1],v)}
  const folds=lu.trunk.getObjectByName('Woven panels')
  const shirt=folds.geometry.attributes.position
  let collar=0
  for(let i=0;i<shirt.count;i++){
   if(Math.abs(shirt.getX(i))<6&&shirt.getZ(i)>32)collar=Math.max(collar,shirt.getY(i))
  }
  const baseline=collar+folds.position.y
  for(let i=-32;i<=100;i++){
   const reach=Math.max(i/100,0)
   const read=i<0?.035+.958*(i+32)/31:.288
   lu.animate(3.27+.084*i,{read,turn:i<0?.361*Math.sin(i*.33):-.027,lean:i<0?-.047:-.162,connect:reach,blink:0})
   lu.root.updateMatrixWorld(true)
   tally.poses++
   const head=lu.trunk.matrixWorld.clone().invert().multiply(lu.face.skull.matrixWorld)
   note(tally.eyes,point.set(0,0,0).applyMatrix4(head).y-lu.arms[0].base.position.y)
   note(tally.chin,point.set(0,-96,58).applyMatrix4(head).y-baseline)
   for(const [side,{grip,wrist,hand,lower}] of lu.arms.entries()){
    const matrix=card.matrixWorld.clone().invert().multiply(grip.matrixWorld)
    const fixed=side===1||reach===0
    check(grip.visible,'missing hand '+side+' at '+i)
    const join=wrist.getWorldPosition(point).distanceTo(hand.getWorldPosition(other))*1000
    tally.join=Math.max(tally.join,join)
    const forearm=hand.getWorldPosition(point).sub(lower.getWorldPosition(other)).normalize()
    axis.set(0,1,0).transformDirection(hand.matrixWorld)
    const bend=axis.angleTo(forearm)*180/Math.PI
    if(fixed)tally.wrist=Math.max(tally.wrist,bend)
    else{
     tally.lift=Math.max(tally.lift,bend)
     tally.step=Math.max(tally.step,right.angleTo(hand.quaternion)*180/Math.PI)
    }
    if(!side)right.copy(hand.quaternion)
    if(fixed)tally.grips++
    const ends=grip.userData.parts
    let start=0
    for(let j=0;j<ends.length;j++){
     let nearest=Infinity,area=0
     // The thenar eminence and the thumb are on the emulsion side.
     const thumb=j===1
     for(let k=start;k<ends[j];k++){
       grip.getVertexPosition(k,point).applyMatrix4(matrix)
       if(Math.abs(point.x)>106||Math.abs(point.y)>68.5)continue
       const d=thumb?-point.z-.68:point.z
       nearest=Math.min(d,nearest)
       if(d<.38)area++
     }
     start=ends[j]
     check(nearest>=0,'penetration '+nearest+' at '+[i,side,j])
     tally.clearance=Math.min(nearest,tally.clearance)
     if(fixed&&j>=1&&j<=4){
       check(area>4,'lost pad contact '+[i,side,j,nearest,area])
       tally.contact=Math.max(tally.contact,nearest)
       tally.pressed++
     }
     if(!side&&reach>=.2)check(!isFinite(nearest),'fingers still above print at '+[i,j])
    }
   }
  }
  return JSON.parse(JSON.stringify(tally,(k,v)=>typeof v==='number'?+v.toFixed(4):v))
 })
 console.log('Lu Guang. Distances in mm, angles in degrees.',report)
 assert.deepEqual(report.errors,[])
 assert.equal(report.pressed,report.grips*4)
 assert(report.contact<.3&&report.clearance>=0)
 assert(report.wrist<15&&report.lift<55&&report.step<8&&report.join<.02)
 assert(report.eyes[0]>171&&report.eyes[1]<193)
 assert(report.chin[0]>3&&report.chin[1]<53)
}).catch(e=>{console.error(e);process.exit(1)})
