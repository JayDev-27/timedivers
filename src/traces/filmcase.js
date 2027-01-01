import {T,group,pi,cos,sin,clamp,part,coat,cyl,pin,pad,card,folder,wire,ticket,north,egg,brass,ruby,nickel,blue,lead,teal,night,straw,ink,rust,milk,buff,sage,brown,still,ease} from './kit.js'
import {silver} from './silver.js'
import {screens} from '../addresses.js'
const down=[-pi/2,pi,0],cream=0xffefc9,navy=0x286377
function reels({root,action,frame}){
 frame(0,[-118.698,-1.485,142.829],[-118.637,-1.853,143.117],41)
 frame(1,[-113.674,-1.412,142.504],[-113.267,-1.713,143.074],44)
 frame(2,[-112.766,-1.431,142.927],[-112.938,-1.942,143.352],44)
 action(0,'Wind the leader','The splice goes past so fast. Wind back to the first clear strip.','shutter',1.623)
 const roll=group(root,-118.561,-1.859,143.103,[0,pi])
 part(roll,'Perforated leader',g=>{
    g.box(0,-.003,0,1.177,.006,.133,0x351713)
    for(let i=-23;i<=23;i++)for(let s of [-1,1])g.box(.025*i,.00031,.0567*s,.013,.001,.011,0xe0b981)
    for(let i=0;i<2;i++){
      const a=-.28+i*.055
      g.rod([a,0,0],[a,.002,0],.019,0xffe4a0,true)
      g.hoop(a,.002,0,.019,.0018,0xd59756,[-pi/2,0,0],24)
    }
 })
 const slots=['east','middle','west']
 for(let i=0;i<slots.length;i++)still(roll,slots[i],.006+(i-1)*.145,.001,0,.136,.079,[-pi/2,0,0])
 const press=group(root,-113.284,-1.655,142.948,north)
 card(press,0,-.074,.004,.181,.201,[],buff,d=>{
  d.text('引 片',.5,.157,.123,brown)
  d.circle(.355,.39,.074,ink);d.circle(.65,.39,.074,ink)
  d.text('MASTER',.5,.568,.104);d.text('1  /  PRINT',.5,.819,.084)
 })
 part(press,'Leader trimmer',g=>{
  for(let k of [-1,1])pin(g,k*.078,-.149,.003,.009)
  g.rod([-.08,.031,.006],[.08,.031,.006],.01,nickel,true)
  g.rod([-.022,.238,.295],[.148,.238,.295],.039,0x5b3022,true)
 })
 ticket(root,-112.936,-1.974,143.327,.373,.187,[-pi/2,pi+.088,0],'38','20:08','苇 茶    /    DELIVERY')
 part(root,'Coffee mark',g=>{g.hoop(-112.883,-1.974,143.401,.087,.0034,0xb18354,[-pi/2,0,0])})
 return {tick([a],t){roll.position.x=-118.597-.319*a}}
}
function can(parent,x,y,z,top,marked=false){
 const body=group(parent,x,y,z)
 const lid=group(body,0,.239,0)
 part(body,'Archive can',g=>{
   cyl(g,0,.109,0,.232,.218,0x655950)
   for(let i=0;i<2;i++)g.hoop(0,.011+.189*i,0,.232,.005,0xb3a886,[-pi/2,0,0],64)
   for(let j=0;j<27;j++){
     const r=.038+j*.0069
     g.hoop(0,.22,0,r,.004,0x221c1a+j*0x010101,[-pi/2,0,0],42)
   }
   if(marked){
    g.box(0,.144,.23,.128,.061,.013,0xf8d095)
    for(let n of [-1,1])g.rod([n*.029,.142,.237],[n*.029,.142,.24],.017,night,true)
    for(let n of [-1,1])g.rod([n*.026,.219,.109],[n*.026,.23,.109],.017,cream,true)
   }
 })
 part(lid,'Removable lid',g=>{
   cyl(g,0,0,0,.249,.033,top)
   g.hoop(0,.016,0,.228,.004,0xbda477,[-pi/2,0,0],58)
   g.hoop(0,.016,0,.167,.004,top===cream?0xe6dabc:0x1b4d59,[-pi/2,0,0],58)
 })
 card(lid,0,.018,0,.249,.112,[-pi/2,0,0],top===cream?'#ffedc9':'#c0dad6',d=>{
   const saved=top===cream
   d.text(saved?'废　片':'放　映',.5,.344,.203,saved?rust:sage)
   d.text(saved?'S C R A P':'S C R E E N',.5,.772,.093,ink)
   d.rect(.019,.034,.962,.934,saved?rust:sage,.013,.009)
 })
 card(lid,0,.001,.25,.196,.033,[],top===cream?'#fff3db':'#114c66',d=>d.text(top===cream?'废片  /  SCRAP':'放映  /  SCREEN',.5,.51,.085,top===cream?rust:milk),512)
 return lid
}
function reed({root,action,frame}){
 frame(0,[39.68,-1.494,137.049],[39.629,-1.676,137.443],43)
 frame(1,[41.697,-1.074,136.193],[41.717,-1.55,137.447],47)
 frame(2,[41.055,-1.291,136.897],[41.399,-1.728,137.437],44)
 action(1,'Watch the glass','The wet ring is on the base. Follow that base while Jun moves the lids.','cup',1.47)
 const pane=silver(root,41.839,-1.003,137.818,1.191,1.447,pi)
 const base=group(root,41.666,-1.813,137.482,north)
 const a=can(base,.315,0,0,navy,true),b=can(base,-.315,0,0,cream)
 // Camellia leaf, paper cuff, receipt time and a ring of tea on the counter.
 const cup=group(root,39.623,-1.817,137.443,north)
 part(cup,'Cup lid',g=>{
  g.hoop(0,.235,0,.087,.003,teal,[-pi/2,0,0],38)
  g.hoop(0,.221,0,.087,.003,egg,[-pi/2,0,0],38)
  g.hoop(0,.004,0,.058,.003,brass,[-pi/2,0,0],38)
  for(let k=0;k<17;k++){
   const t=k*.133-1.328
   g.orb(.071*sin(t),.192,.071*cos(t),.003,.004,.002,teal)
  }
 })
 card(cup,0,.102,.102,.133,.084,[],buff,d=>{
  d.text('38   →',.5,.352,.241,ink)
  d.text('20:08',.51,.79,.119,brown)
 })
 part(base,'Crescent of tea',g=>{
   const stains=Array.from({length:28},(_,j)=>[.348+.242*sin(.66+j*.077),.006,.015+.246*cos(.66+j*.077)])
   wire(g,stains,.0067,0x673519)
   for(let j=0;j<19;j++){
     const [x,y,z]=stains[(j*5)%28]
     g.orb(x+.021*sin(j),.004,z+.014*cos(j),.0067,.0021,.0048,0x713819)
   }
 })
 return {tick([,k],t){
   a.position.x=-k*.63;b.position.x=k*.63
   a.position.y=.239+.45*sin(pi*k)
   b.position.y=.239+.222*sin(pi*k)
   a.rotation.z=.144*sin(k*pi);b.rotation.x=.146*sin(k*pi)
   pane.draw(t)
 },exit:pane.exit}
}
function projection({root,action,frame}){
 frame(0,[-27.81,3.507,145.243],[-27.501,2.826,146.366],42)
 frame(1,[-25.377,3.476,145.906],[-25.315,2.94,146.365],44)
 frame(2,[-23.629,3.215,145.527],[-23.756,2.962,146.265],41)
 action(1,'Lift white lid','The press is three minutes away. Check the leader under the white lid.','cup',.831)
 const cart=group(root,-27.503,2.651,146.415,north)
 card(cart,.04,.099,.293,.304,.117,[],buff,d=>{
  d.text('PRESS    21:06',.5,.301,.094,rust)
  d.text('回 收    /    04',.5,.73,.074)
 })
 part(cart,'Wire cage',g=>{
   for(let s of [-1,1])g.rod([s*.565,0,.324],[s*.565,.577,.324],.018,brass)
   g.rod([-.569,.582,.325],[.569,.582,.325],.022,brass)
   for(let j=0;j<4;j++)g.hoop(0,.031+j*.142,-.024,.292,.0061,0x978777,[-pi/2,0,0],47)
 })
 const reel=group(root,-25.302,2.899,146.374,north),lid=group(reel,0,.044,-.231)
 part(reel,'Twin punch',g=>{
   for(let k=0;k<26;k++)g.hoop(0,.035,0,.037+k*.007,.004,0x412515+k*0x010101,[-pi/2,0,0],61)
   g.box(.001,.045,.083,.311,.008,.121,0xc59669)
   for(let n of [-1,1])g.rod([n*.042,.048,.085],[n*.042,.053,.085],.027,night,true)
 })
 part(lid,'Scrap lid',g=>{
   cyl(g,0,.024,.231,.247,.042,cream)
   g.hoop(0,.047,.231,.209,.005,0xbb956c,[-pi/2,0,0],58)
 })
 card(lid,0,.048,.232,.27,.148,[-pi/2,0,0],buff,d=>d.stamp('废 片   /   SCRAP',.51,.51,.867))
 const log=group(root,-23.724,2.918,146.318,[0,pi,-.027])
 part(log,'Log book holder',g=>{
   g.round(0,0,0,.473,.463,.059,lead,[-.241])
   g.rod([0,-.237,.008],[0,-.011,-.121],.024,brass,true)
 })
 card(log,0,0,.036,.428,.411,[-.241],milk,d=>{
   d.text('T I D E   /   04',.5,.097,.061,sage)
   d.text('21:02    PAN',.5,.717,.077)
   d.text('21:06    PRESS',.5,.834,.065,ink)
   d.rules(.648,.896,3)
   d.stamp('留 查',.79,.792,.306,-.231)
 })
 const view=still(log,'middle',0,.053,.029,.367,.183,[-.241,0,0])
 const screen=screens.cinema?.material
 const prior=screen?.map
 if(screen)screen.map=view.material.map
 return {tick([,b],t){
  lid.rotation.x=-b*1.718
  if(screen)screen.color.setScalar(.975+.025*sin(t*47))
 },exit(){
  if(screen){screen.map=prior;screen.color.set(0xffdab2)}
 }}
}
export const filmcase={'04A':reels,'04B':reed,'04C':projection}
