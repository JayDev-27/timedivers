import {riding,cycleBlocks} from './cycling.js'
// Residents know their own stretch of street. Present-day conversations introduce cases
// without exposing the solutions. A print replaces this roster with the people who were there.
import {scene,pi,v,clamp,blocked,camera,sun} from './engine.js'
import {softShade,player} from './actor.js'
import {levelName} from './portals.js'
import {floor} from './quarter.js'
import {pose,tailor,seconds} from './tailor.js'
const ink=0x332937,umber=0x50372e,blue=0x385482,sage=0x407363,flax=0xffdfae,chili=0xb0432e,paper=0xf2ede3,ochre=0xf4a939,slate=0x373843
function style(h,hair,head,coat,accent,job,woman=false,bag=false,glasses=false,pants=slate,skin=0xffd5b4){
 return {h,hair,style:head,coat,accent,job,woman,bag,glasses,pants,skin,old:hair===0x6f6c73}
}
const outfits={
 med:style(1.677,0x342630,'bun',0xe5ede6,0x366e72,'worker',true,false,true,0x7ba2a6),
 family:style(1.682,0x67504b,'short',0x668f8e,0x455e71,'clerk',false,false,true,0x415550),
 post:style(1.788,ink,'short',0x25405c,0xc5dde3,'shirt',false,false,false,0x273248),
 sergeant:style(1.68,ink,'tail',0x364b61,0xbbceda,'shirt',true,false,true,0x2d3944),
 sprout:style(1.654,ink,'bun',0x245644,0xf1dfac,'worker',true,false,true),
 mei:style(1.604,umber,'bun',0xf5e5c3,0xb13d31,'chef',true),
 qin:style(1.686,0x442c2e,'tail',0x317c87,0xf4963d,'worker',true,true),
 bo:style(1.773,0x161d26,'short',0x474a63,0x996345,'shirt',false,true),
 ying:style(1.592,ink,'bob',0x4d7790,0xd9d4ad,'worker',true),
 bao:style(1.744,0x251f2b,'short',0x376060,0xcf9662,'jersey',false,false,false,0x414849,0xe7b38d),
 sun:style(1.557,0x6f6c73,'bun',0x89515b,0xefcca7,'shirt',true,false,true,0x714c42),
 ji:style(1.799,0x32333d,'short',0x913c34,paper,'jersey',false,false,false,0x254275,0xf1c2a2),
 nan:style(1.689,ink,'bob',0x2e4973,paper,'shirt',true,false,false,0x1a3046),
 yun:style(1.622,0x6f6c73,'bob',0x6b564f,0x464338,'shirt',true,false,true),
 jun:style(1.759,0x562e22,'short',0x906048,0x5e3821,'jersey',false,true),
 li:style(1.705,0x251f29,'tail',0x366266,paper,'shirt',true,true,true),
 hu:style(1.661,0x6f6c73,'short',0x635348,0xc1996b,'jersey',false,false,true,slate,0xe9b58c),
 jia:style(1.625,0x382b2a,'bob',0xc5dad1,0x36605d,'chef',true),
 runner:style(1.693,0x2c2630,'cap',0x226a76,0xefc445,'worker',false,false,false,0x29364b,0xf3c39c),
 steward:style(1.801,ink,'cap',0x354164,0xffcc75,'shirt'),
 clerk:style(1.616,0x4e322c,'tail',0xde9160,0x743f3b,'shirt',true,false,true,0x4e5464),
 examiner:style(1.72,0x191826,'short',0x4e5165,0xbbc7c7,'shirt',false,false,true),
 wen:style(1.738,0x2b2929,'cap',0xede7ca,0x22453e,'chef',false,false,false,slate,0xf2c09b),
 artist:style(1.647,0x462b26,'bob',0x944364,0x774547,'jersey',true,true),
 du:style(1.823,0x151824,'short',0x262331,0x6f635d,'jersey',false),
 school:style(1.712,ink,'tail',0xa6bbd0,0xfef0d6,'jersey',true,true,false,0x47516a),
 editor:style(1.736,0x48353c,'short',0xc1ab7b,0x7a6848,'shirt',false,true,true,0x505657)
}
// x, z, facing in radians, appearance, name, work, conversation, optional file.
const locals=[
 [-117.584,-155.12,-2.555,'steward','Shuang','Keeper of the hall','The strings over the courtyard all run back to a box beside the west gate. I used to climb a ladder for every last one of them.',4],
 [-125.378,-165.003,1.861,'editor','Tan','Retired stagehand','Use the outside doors at the top of the steps. The two stairs take you to the same room. From the balcony you can see clear across the strait.'],
 [-116.292,-148.718,-1.947,'yun','Auntie Qian','Guild secretary','The paper was thinner than the film. We had to press a coin against it when the doors were open. Can you find the ledger by the little round tin?',4,'Assembly room'],
 [-124.605,-141.374,2.476,'examiner','Wei','Archivist','One projectionist wrote every title on the inside of the lid. Turn a can upside down and you have a tiny programme for an entire year.',4,'Assembly room'],
 [36.149,-117.687,.149,'med','Meng','Visitors’ desk','The man in Room 1 used to mend fishing boats. His daughter has been trying to bring a little of the harbour up here. She left a note on the cabinet.'],
 [51.329,-117.186,-.151,'med','Yao','Pharmacy','The blue machine gives out visitor slips too. There’s one by the chairs, on either side of the main aisle.'],
 [29.811,-116.97,1.663,'family','Gan','Visitor','The man at West Ferry once repaired a net for us in the rain. A very quiet man. I only learned his name when I saw it printed on a gate receipt.',3],
 [42.232,-123.996,-.748,'family','Shiwen','Visitor','My brother always says he can hear the bell from here. I can hear the bus doors better. The 07 still comes up the hill at night.'],
 [35.731,-113.411,-2.641,'clerk','Lanxin','Visitor','I used to bring magazines. Now my father just wants to know how the boats are doing. Do you have a picture from the water?'],

 [109.579,29.286,3.025,'sergeant','Yu','Visitors’ desk','The public monitors are down the hall to my right. One of the cameras looks straight down Needle Bridge. You can keep a frame if you need to match the angle.',6],
 [104.584,31.066,1.286,'post','Zhao','Watch officer','I marked it as a black car in my first report. Under the bridge lamps everything looks black. I filed an amendment once I saw what the morning crew got.',6],
 [99.138,36.294,2.734,'examiner','Jiang','Camera operator','Use the console in the middle. The six numbered channels are live. The little windows on the wall cycle through recordings at different times of day.'],
 [120.02,34.724,.324,'clerk','Xuemei','Intake clerk','If you sign a carbon copy too lightly there’s a name on one sheet and no trace on the other. We put a card underneath now.',6],
 [27.588,13.421,2.967,'sprout','Rui','Sprout Milk Tea','Those kids always bring a whole stack of papers to the counter. Yesterday the coach sent one back for a clean copy. He didn’t want the date to show.',2],
 [32.912,17.729,-2.977,'school','Zhi','Banyan student','Every spring the team sends a postcard to the people who paid for the court. Mine came back this year. Same address as always.',2],
 [-8.619,1.268,.728,'sun','Auntie Jin','Tea merchant','Mei put out a bowl at six and kept warming it up all evening. Her daughter usually gets back before the noodles go soft.',1],
 [5.142,1.368,-.793,'editor','Shi','Book editor','Half the street used to have a darkroom. Look for the red light behind the counter. The stairs to the loft are by the sofa.'],
 [-21.968,16.862,2.44,'bo','Ye','Arcade cleaner','The blue cycle belongs to the collector. I move it every morning to sweep. You can lose sight of a whole person behind that repaired pillar.',1],
 [-41.551,-1.053,-.17,'mei','Luo Mei','Copper Spoon','They sent the film of Qin to everyone at the market. We both watched it. She wouldn’t look at me when we got to the bit with the tin.',1],
 [-106.328,-3.348,.209,'runner','Lin','Dispatcher','The little brass numbers stick together after rain. I write every departure on the back of the board, just in case.',1],
 [45.442,-.847,.12,'jia','Jie','Corner clerk','When the copier stalls you can lift the lid to get a better look. Someone forgot a page under there yesterday.',2],
 [101.428,-105.411,2.144,'ji','Coach Ji','Banyan Court','It took the whole building to get this court resurfaced. There’s still an old donor board in that cabinet by the gate.',2],
 [141.467,-104.735,.669,'ying','Sun Ying','Block Nine','I know my father’s hand. He never signed a thing before he knew what was written above his name.',2],
 [21.023,-45.061,2.906,'artist','An','Student','The fastest way down is the staircase. For a gentler way to the shops, go round by Camphor Road.'],
 [-158.201,-99.413,-.991,'wen','Wen','Dawn cook','The bell wakes my whole street. The first ferry crew buy their eggs here. I know every coat, even if I can’t see the face.',3],
 [-221.988,-105.133,-.66,'nan','Nan','Gate attendant','By the time I found Bao the meeting had already started. I keep thinking of the green light on the gate. It means somebody got through.',3],
 [-210.376,39.767,.17,'bao','Bao','Net mender','I wore my old slippers to the meeting. They wouldn’t let me in. It was a bad morning to be late.',3],
 [-163.018,95.434,-1.694,'hu','Old Ma','Bridge keeper','Walk slowly when the bell rings. That bright patch under the lamp is a reflection. It looks like someone walking towards you.',6],
 [-114.288,141.776,3.079,'editor','Ming','Archivist','A can protects a reel from light. Its label can travel without the reel. Yun punched her own marks into the leader.',4],
 [-29.967,136.092,2.389,'yun','Yun','Projectionist','They wanted to play the film one last time. My wife would have asked to see the tail first. She was always more interested in the people behind the camera.',4],
 [40.993,138.655,pi,'jia','Reed','Tea shop owner','There’s a deep groove on my counter where people put their wet tins. One of them left a peculiar crescent.',4],
 [-10.229,180.154,1.642,'jun','Ren','Dock photographer','Stand at the rail and watch the sky change over the boats. The last orange light reaches the bridge a little later.'],
 [222.077,39.072,.93,'runner','Xu','Platform marshal','The station is a park now. We have one sign painter who still comes back here to touch up the old lettering. He won’t be back for a while.',5],
 [206.515,-1.346,.287,'steward','Tan','Depot clerk','Shift change is always a mess. The easiest way to check is to compare the ledger to the locker lamps.',5],
 [235.975,-105.589,.617,'bo','Bo','Night driver','I brought home hot buns. They’d gone cold by the time the clinic called. What did the display over Exit B show?',5],
 [-108.349,-103.414,.627,'clerk','Fei','Receptionist','The lift goes straight up. She sat beside the blinds with a pair of scissors and a sheet of black paper.',6],
 [-31.677,-105.814,.014,'examiner','Yang','Records clerk','The metal stamp is cut backwards. I keep the first good impression here until somebody comes to claim it.',6],
 [-71.65,85.071,-1.981,'artist','Hui','Print seller','Look along the line of the lamps. The bridge hides the second railing behind the first from here.']
]
// Paths are straight segments on public ground. Movement turns at the end of each route.
const walkers=[
 [-26.953,4.159,15.762,4.159,'school','Feifei','I get all my ID pictures taken at the studio. They keep the old ones in a drawer.'],
 [13.564,8.234,-39.936,8.234,'jun','Lei','I’d take the alley by the bookshop. You can see the lights of the court at the top.'],
 [-49.626,4.693,-109.749,4.693,'artist','Lan','I like the market just before closing. You can hear every shutter drop from here.'],
 [11.723,7.348,76.282,7.348,'runner','Yong','I have another three deliveries before dark.'],
 [-22.255,10.636,-5.723,10.636,'clerk','Bei','Look up when you cross this lane. The old balustrades are still there.'],
 [88.611,-92.626,151.719,-92.626,'editor','Lin','My uncle lives on the fifth floor. They’ve got a washing line up on the roof.'],
 [19.709,-28,19.709,-79.3,'bao','Chen','I take the steps two at a time. My knees always regret it.'],
 [-242.172,-92.531,-201.363,-92.531,'steward','Tan','The tide tables are posted at the terminal.'],
 [-166.315,-92.716,-106.32,-92.716,'school','Mia','I always count the bells when the ferry leaves.'],
 [-165.087,53.45,-165.087,124.263,'li','Ning','I should get home before they open the bridge.'],
 [-169.446,131.218,-96.826,131.218,'jun','Huai','We’re collecting the last of the negatives.'],
 [-52.503,132.098,57.784,132.098,'bo','Jun','Are you going to the last screening too?'],
 [56.763,130.631,-48.413,130.631,'school','Shan','The lights turn red at the end of the screening.'],
 [41.291,175.815,-54.279,175.815,'nan','Min','I walk out here until I can smell the tide on my clothes.'],
 [190.216,46.113,249.78,46.113,'bao','Shu','My brothers both used to work here when it was a station.'],
 [194.552,5.667,241.515,5.667,'clerk','Xin','When the line is closed the night bus goes from the courier depot.'],
 [213.669,-92.582,263.771,-92.582,'artist','Yan','Last train out, first bus back. It’s the only way I can manage the early shift.'],
 [-113.165,-92.711,-23.515,-92.711,'editor','Zhen','The best view of this street is from the records room.']
]
const actors={
 '01A':['qin','mei'],'01B':['runner','qin','du'],'01C':['mei','du','steward'],
 '02A':['jia','ying','du'],'02B':['ji','school','hu'],'02C':['sun','ying'],
 '03A':['hu','bao','wen'],'03B':['nan','du','runner'],'03C':['nan','bao'],
 '04A':['yun','jun','runner'],'04B':['jun','jia'],'04C':['jun','yun'],
 '05A':['bo'],'05B':['runner','clerk'],'05C':['hu','steward'],
 '06A':['li','du'],'06B':['examiner','du'],'06C':['li','examiner','du']
}

const people=[],memories=[],quiet=v(),look=v()
let imprint=null,count=0,still=null
const sightDistance=(x,z,q)=>{
 const [u,t]=q.stand,[focus,,depth]=q.target
 const a=focus-u,b=depth-t,d=clamp(((x-u)*a+(z-t)*b)/Math.max(.01,a*a+b*b))
 return Math.hypot(x-u-a*d,z-t-b*d)
}
function standAt(x,z,obstacles){
 for(let i=0;i<123;i++){
  let angle=i*2.4,dist=.291*Math.sqrt(i)
  let a=x+Math.cos(angle)*dist,b=z+Math.sin(angle)*dist
  const y=floor(a,b)
  if(blocked(a,b,y,.272)||Math.abs(y-floor(x,z))>.338)continue
  if(obstacles.some(q=>sightDistance(a,b,q)<.572))continue
  if(memories.some(o=>Math.hypot(a-o.x,b-o.z)<.786))continue
  return [a,b]
 }
 return [x,z]
}
function person(x,z,angle,role,name,job,text,chapter,flight=null){
 return {x,z,angle,role,spec:outfits[role],name,job,text,chapter,flight,phase:0,effort:0,facing:0,seed:count++*5.757,stamp:0}
}
export function streetCast(evidence){
 let views=Object.values(evidence).filter(row=>row.level==='Street').flatMap(row=>row.views.concat(row.clues))
 for(let [x,z,angle,...attrs] of locals){
  const level=attrs[5]||'Street'
  const [u,t]=level==='Street'?standAt(x,z,views):[x,z]
  people.push({...person(u,t,angle,...attrs.slice(0,5)),level})
 }
 for(let [j,[ax,az,bx,bz,role,name,line]]of walkers.entries()){
  let yaw=Math.atan2(bx-ax,bz-az),length=Math.hypot(bx-ax,bz-az)
  let dist=(j===0?.826:j===1?.453:(.325+j*.3819)%1)*length
  let flight={ax,az,bx,bz,length,dist,dir:1,rate:.914+(j%4)*.128,yaw,wait:0}
  let t=dist/length
  people.push(person(ax+t*(bx-ax),az+t*(bz-az),yaw,role,name,'In the neighborhood',line,null,flight))
 }
}
function hide(p){
 if(p.group)p.group.visible=p.shadow.visible=false
}
function appear(p){
 if(!p.group){
  Object.assign(p,tailor(p.role,p.spec))
  p.group.name='Resident • '+p.name
  scene.add(p.group)
  p.shadow=softShade(p.x,floor(p.x,p.z),p.z,.84,.62,.488)
  delete p.shadow.userData.detail
  p.shadow.name='Foot contact'
 }
 p.group.visible=p.shadow.visible=true
}
export function assignment(f=null,config){
 for(let p of memories){
  if(p.group){
   p.body.skeleton.dispose()
   scene.remove(p.group);scene.remove(p.shadow)
   p.shadow.geometry.dispose();p.shadow.material.dispose()
  }
 }
 memories.length=0;imprint=f;still=null
 if(!f)return
 for(let p of people)hide(p)
 const avoid=config.views.concat(config.clues)
 for(let [j,role]of actors[f.id].entries()){
  const clue=config.clues[j]||config.clues[0]
  let [x,,z]=clue.target,[u,t]=clue.stand
  const r=Math.atan2(u-x,t-z)+(j%2?1:-1)*1.163
  let [a,b]=standAt(x+1.17*Math.sin(r),z+1.17*Math.cos(r),avoid)
  let angle=Math.atan2((u+x)*.5-a,(z+t)*.5-b)
  memories.push(person(a,b,angle,role,role,'',''))
 }
}
let velocityX=0,velocityZ=0,prevX=0,prevZ=0
function walk(p,dt,dist){
 const f=p.flight
 if(!f)return
 f.wait=Math.max(0,f.wait-dt)
 if(f.wait>0||dist<.694&&Math.hypot(velocityX,velocityZ)<.12&&!(f.hold>0)||p===still){p.effort*=Math.exp(-12*dt);return}
 const desired=f.yaw+(f.dir<0?pi:0)
 const turn=desired-p.angle
 p.angle+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*6.13))
 const stride=Math.min(.101,dt*f.rate*Math.max(0,Math.cos(turn)))
 const next=f.dist+stride*f.dir
 const progress=next/f.length,x=f.ax+progress*(f.bx-f.ax),z=f.az+progress*(f.bz-f.az)
 if(riding&&dist<11.4){
  const dirX=Math.sin(riding.heading),dirZ=Math.cos(riding.heading)
  const u=(p.x-riding.x)*dirX+(p.z-riding.z)*dirZ,n=(p.x-riding.x)*dirZ-(p.z-riding.z)*dirX
  if(u>-.839&&u<10.2&&Math.abs(n)<1.271&&riding.speed>-.106){
   f.yield=(n>0?1:-1)*(1.319-Math.abs(n))
   f.yieldX=(p.x-x)+dirZ*f.yield;f.yieldZ=(p.z-z)-dirX*f.yield;f.hold=1.211
  }
 }
 // Reserve enough shoulder room before the pedestrian reaches the player.
 if(!riding&&dist<4.236){
  const speed=Math.hypot(velocityX,velocityZ)
  const dirX=speed>.13?velocityX/speed:-Math.sin(p.angle)
  const dirZ=speed>.13?velocityZ/speed:-Math.cos(p.angle)
  const dx=p.x-player.x,dz=p.z-player.z,across=dx*dirZ-dz*dirX
  if((speed>.18||dist<.831)&&dx*dirX+dz*dirZ>-.12&&Math.abs(across)<.794){
   const side=across>=0?1:-1,k=side*(.922-Math.abs(across))
   const a=p.x-x+dirZ*k,b=p.z-z-dirX*k
   if(!blocked(x+a,z+b,floor(x+a,z+b),.238)){
    f.yieldX=a;f.yieldZ=b;f.hold=.834
   }
  }
 }
 if(f.hold>0)f.hold-=dt
 const destinationX=x+(f.hold>0?f.yieldX:0),destinationZ=z+(f.hold>0?f.yieldZ:0)
 const dx=destinationX-p.x,dz=destinationZ-p.z,k=Math.min(1,dt*2.04/(Math.hypot(dx,dz)+1e-7))
 const xx=p.x+dx*k,zz=p.z+dz*k
 if(next<0||next>f.length||blocked(xx,zz,floor(xx,zz),.217)||cycleBlocks(xx,zz)){
   f.dir*=-1;f.wait=.752;p.effort=0;return
 }
 p.x=xx;p.z=zz;f.dist=next
 p.effort+=(1-p.effort)*(1-Math.exp(-dt*12))
 p.phase+=stride*2*pi/1.516
}
export function publicLife(t,dt,lens,eye=player){
 const dx=player.x-prevX,dz=player.z-prevZ
 if(Math.abs(dx)+Math.abs(dz)<1.6){
  const w=1-Math.exp(-dt*12.32)
  velocityX+=(dx/Math.max(dt,.004)-velocityX)*w;velocityZ+=(dz/Math.max(dt,.004)-velocityZ)*w
 }else velocityX=velocityZ=0
 prevX=player.x;prevZ=player.z
 seconds.value=t
 let heads=imprint?memories:people,level=levelName()
 camera.getWorldDirection(look)
 for(let p of heads){
  if(!imprint&&level!==(p.level||'Street')){hide(p);continue}
  let d=Math.hypot(eye.x-p.x,eye.z-p.z)
  if(p.flight&&d<76)walk(p,dt,d)
  if(imprint&&document.body.classList.contains('looking')&&d<2.21){hide(p);continue}
  if(d>44.34||d<.384||lens&&p.flight&&d<1.24){hide(p);continue}
  const y=floor(p.x,p.z)
  quiet.set(p.x,y+p.spec.h*.639,p.z).sub(camera.position)
  if(look.dot(quiet)<-.374||quiet.lengthSq()<.34){hide(p);continue}
  if(!p.group)appear(p)
  p.group.visible=p.shadow.visible=true
  if(!p.flight&&d>14&&t-p.stamp<.119)continue
  p.stamp=t
  let attention=0
  if(eye===player&&d<4.032){
   let turn=Math.atan2(player.x-p.x,player.z-p.z)-p.angle
   attention=clamp(Math.atan2(Math.sin(turn),Math.cos(turn)),-.796,.796)
  }
  p.facing+=(attention-p.facing)*(1-Math.exp(-dt*6.145))
  pose(p,t+p.seed)
  p.group.rotation.y=p.angle
  p.group.position.set(p.x,y+.008,p.z)
  p.shadow.position.set(p.x,y+.041,p.z)
  p.shadow.rotation.y=p.angle
 }
}
export function neighbour(){
 if(imprint)return
 camera.getWorldDirection(look)
 let found=null,best=3.02
 for(const p of people){
   if(!p.group?.visible||(p.level||'Street')!==levelName())continue
   quiet.copy(p.group.position);quiet.y+=p.spec.h*.817;quiet.sub(player)
   let d=quiet.length(),score=d+(1.-quiet.normalize().dot(look))*2.65
   if(d<2.71&&score<best){best=score;found=p}
 }
 return found
}
export function occupied(x,z){
 for(const n of imprint?memories:people){
  if(!imprint&&(n.level||'Street')!==levelName())continue
  const d=(x-n.x)**2+(z-n.z)**2
  if(d<.429**2&&d<(player.x-n.x)**2+(player.z-n.z)**2)return true
 }
 return false
}
export const castList=()=>imprint?memories:people

