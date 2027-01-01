import {T,group,pi,cos,sin,abs,pow,clamp,part,coat,cyl,pin,pad,card,folder,wire,ticket,flat,north,egg,brass,ruby,nickel,blue,lead,teal,night,straw,ink,rust,milk,buff,sage,brown,still} from './kit.js'
import {silver} from './silver.js'
const down=[-pi/2,pi,0]
function seal(d,x,y,size,s,colour=rust){
 const {path,rect,height,width}=d,h=size*width/height
 const p=(a,b)=>[x+size*a*s,y+b*h]
 path([p(-.449,.347),p(0,-.433),p(.178,-.112)],size*.067,colour)
 path([p(.305,.089),p(.449,.347),p(-.449,.347)],size*.067,colour)
 path([p(-.289,.254),p(0,-.236),p(.131,-.004)],size*.021,colour)
 path([p(.186,.079),p(.289,.254),p(-.289,.254)],size*.021,colour)
 d.circle(x,y+.108*h,size*.068,colour)
}
function receipt(d){
 d.rect(.024,.048,.952,.911,rust,.017,.005)
 d.text('北　岗    /    NORTH',.499,.146,.073)
 d.text('19:35',.311,.377,.117)
 d.text('E  2  7',.315,.521,.057,sage)
 seal(d,.741,.426,.39,-1)
 d.rules(.264,.74,2)
 d.bars(.081,.805,.481,.077,ink)
 d.text('07 · 23',.769,.842,.057)
}
function stripes({root,action,frame}){
 frame(0,[-109.645,46.871,-105.102],[-111.771,47.682,-102.573],48)
 frame(1,[-105.153,46.176,-104.99],[-105.34,45.672,-104.413],37)
 frame(2,[-104.211,46.136,-104.786],[-104.524,45.737,-104.311],44)
 action(1,'Slide the mask','The witness agreed to show us the waterline. Can the bands stay visible if you hide her face?')
 const trim=group(root,-110.814,47.542,-102.749,north)
 part(trim,'Window catch',g=>{
  g.rod([.521,.112,0],[.521,.581,0],.016,nickel,true)
  g.round(.523,0,0,.057,.575,.104,nickel)
  g.rod([.523,-.161,.06],[.164,-.15,.089],.021,lead,true)
  pin(g,.524,.226,.051,.017)
 })
 card(trim,.521,.487,0,.528,.231,[],buff,d=>{
  d.text('WEST  /  12',.5,.26,.109);d.text('17:55',.5,.692,.126,sage)
 })
 const p=group(root,-105.375,45.669,-104.393,north)
 part(p,'Fibre print',g=>g.box(0,-.003,0,.514,.007,.311,egg))
 still(p,'glass',0,.002,0,.482,.279,flat)
 const m=group(p,.215,.009,-.074)
 part(m,'Cut-out mask',g=>{
   g.box(0,0,0,.108,.004,.122,night)
   g.box(.013,.001,-.132,.039,.004,.147,night)
   g.box(.015,.001,-.207,.087,.004,.023,0xd7804d)
 })
 const filing=group(root,-104.524,45.72,-104.319,[-.166,pi,-.051])
 part(filing,'Office sleeve',g=>{
    g.box(0,-.003,0,.348,.007,.412,0xcc8947)
    g.round(.071,0,-.222,.177,.006,.052,0xd9a368)
 })
 card(filing,0,.002,0,.33,.397,flat,'#d3b27a',d=>{
   d.rect(.068,.062,.867,.86,ink,.016,.006)
   d.text('YUGUANG   /   12',.5,.175,.072)
   seal(d,.5,.408,.381,-1,ink)
   d.text('AFTER HOURS',.5,.649,.066)
   d.stamp('已 遮 挡',.579,.765,.53)
 })
 return {tick([,b]){m.position.x=.226-.142*b;m.position.z=-.085+.033*b}}
}


function registry({root,action,frame}){
 action(0,'Turn over die','The missing tooth is on one side of the tool. Which side would it leave blank on paper?','can')
 frame(0,[-30.663,5.324,-106.826],[-30.693,4.962,-107.429],46)
 frame(1,[-30.064,5.236,-107.117],[-30.106,4.778,-107.416],43)
 frame(2,[-28.337,5.493,-106.682],[-28.145,5.135,-107.556],45)
 const block=group(root,-30.814,4.758,-107.413)
 part(block,'Stamp carrier',g=>{
   g.round(0,.05,0,.157,.092,.211,lead)
   for(let i of [-1,1])g.box(i*.078,.163,0,.016,.217,.031,brass)
 })
 const press=group(block,0,.18,0)
 part(press,'Stamp wheel',g=>{
   g.rod([-.095,0,0],[.095,0,0],.02,brass,true)
   for(let s of [1,-1])g.rod([s*.074,0,0],[s*.084,0,0],.042,0x542716,true)
   g.round(0,0,0,.144,.165,.063,0x652519)
 })
 card(press,0,0,.034,.125,.144,[],buff,d=>{
   d.text('E27',.5,.381,.221)
   d.text('原　模',.5,.716,.154)
 })
 card(press,0,0,-.034,.144,.165,[pi,0,0],'#481827',d=>seal(d,.5,.49,.899,1,'#fa8959'))
 folder(root,-30.127,4.771,-107.434,.261,.339,-.149,milk,receipt)
 const envelope=group(root,-28.128,5.197,-107.474,[-.355,.022,0])
 part(envelope,'Envelope',g=>g.box(0,0,0,.411,.225,.008,egg))
 card(envelope,0,0,.005,.406,.223,[],buff,d=>{
   d.path([[0,0],[.5,.589],[1,0]],.004)
   d.circle(.5,.575,.097,rust)
   seal(d,.5,.565,.144,-1,buff)
   d.text('北 岗',.24,.834,.063);d.text('02',.775,.812,.066)
 })
 return {tick([a]){press.rotation.x=pi*a}}
}
function bridge({root,frame,action}){
 frame(0,[-166.119,-.932,88.875],[-166.7,-1.239,87.593],49)
 frame(1,[-161.769,-.537,91.477],[-161.728,-.553,92.423],43)
 frame(2,[-165.834,-.422,88.383],[-166.396,-.753,87.606],34)
 action(1,'Adjust the glass','The booth is behind that steel brace. Tilt the inspection glass until you see what the examiner is holding.','water',1.103)
 const gauge=group(root,-166.71,-1.331,87.587)
 part(gauge,'Gauge guard',g=>{
   g.round(0,.014,.011,.412,.598,.056,lead)
   for(let s of [1,-1]){
      g.round(0,.107*s,.045,.383,.121,.041,0xa69665)
      g.round(0,.107*s,.064,.35,.095,.031,0xffdd8e)
   }
 })
 card(gauge,0,-.223,.064,.344,.09,[],'#274758',d=>d.text('↗   21:26    OUT',.5,.52,.091,buff))
 const glass=group(root,-161.738,-.606,92.432,north)
 const tilt=group(glass)
 part(tilt,'Inspection mirror',g=>{
   g.hoop(0,0,0,.308,.021,nickel)
   g.hoop(0,0,-.014,.324,.013,brass)
   g.rod([-.303,0,0],[-.411,0,-.041],.036,lead,true)
 })
 const pane=silver(tilt,0,0,.015,.591,.591,0,true)
 const witness=group(root,-161.888,-.682,91.683)
 card(witness,0,0,.005,.433,.484,[],milk,receipt)
 part(witness,'Clipboard',g=>{
   g.round(0,0,-.012,.479,.525,.023,0x784828)
   g.round(0,.225,.019,.16,.051,.016,nickel)
   g.rod([-.031,-.251,-.094],[-.052,-.692,-.132],.029,teal,true)
 })
 witness.traverse(o=>{if(o.isMesh)o.layers.set(7)})
 const privateSlot=group(root,-166.381,-.747,87.608,[0,.271])
 part(privateSlot,'Harbour message console',g=>{
  g.round(0,0,0,.433,.308,.055,lead)
  g.round(0,-.172,.066,.442,.029,.205,0x77918d)
  g.rod([-.183,0,-.034],[-.276,0,-.167],.035,nickel,true)
 })
 card(privateSlot,0,0,.029,.366,.259,[],'#153745',d=>{
   d.text('PUBLIC   DISPLAY',.501,.156,.071,buff)
   for(let i=0;i<3;i++)d.rect(.116,.29+.183*i,.77,.011,buff)
   d.text('港 口 播 报',.5,.372,.078,milk);d.text('LIVE',.5,.561,.081,'#8ce0d4')
   d.text('SHARE   ↗',.491,.828,.082,'#a1edcf')
 })
 return {tick([,b],t){
    tilt.rotation.y=-.35+.43*b
    pane.draw(t)
 },exit:pane.exit}
}
export const waterline={'06A':stripes,'06B':registry,'06C':bridge}
