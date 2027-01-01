import {T,group,pi,cos,sin,abs,pow,clamp,part,coat,cyl,pin,pad,card,folder,wire,ticket,flat,north,egg,brass,ruby,nickel,blue,lead,teal,night,straw,ink,rust,milk,buff,sage,brown} from './kit.js'
function bars({action,frame,root}){
 frame(0,[241.147,4.979,-102.71],[241.45,4.826,-103.717],54)
 frame(1,[237.942,5.231,-107.616],[238.05,4.779,-107.949],38)
 frame(2,[236.725,6.128,-102.394],[237.682,6.648,-105.066],51)
 action(1,'Turn over ticket','The fare collector marked the back. Can you match it to the exit sign?','request',.52)
 card(root,241.44,4.49,-103.717,.53,.19,[],'#233544',d=>{
   d.text('23:49',.388,.492,.18,milk)
   d.text('B',.83,.509,.128,buff)
   d.path([[.7,.119],[.7,.876]],.005,buff)
 })
 const slip=group(root,238.06,4.78,-107.981,[-pi/2,.363])
 ticket(slip,0,0,.001,.221,.142,[],'02','¥ 3.00','东 线    /    EAST LINE')
 card(slip,0,0,-.001,.221,.142,[pi,0,0],buff,d=>{
   d.rect(.048,.071,.916,.858,ink,.041,.009)
   for(let i=0;i<2;i++)d.rect(.139+i*.101,.206,.034,.566,ink)
   d.text('B',.616,.362,.239);d.text('23:49',.625,.685,.123,rust)
 })
 part(root,'Depot directory',g=>{
   g.round(237.787,6.169,-105.113,2.383,.963,.067,lead)
   for(let s of [-1,1])g.rod([237.787+s*.848,6.51,-105.108],[237.787+s*.848,6.974,-105.108],.026,nickel)
 })
 card(root,237.787,6.179,-105.072,2.31,.883,[],'#162b35',d=>{
   d.text('RD  17',.247,.248,.084,buff)
   d.text('DEPOT   KEY   RETURN',.669,.248,.049,milk)
   d.rect(.137,.51,.377,.092,'#fb8637');d.rect(.616,.51,.247,.092,'#fb8637')
   d.text('MAIN       /       23:31',.5,.806,.056,milk)
 })
 return {tick([,b]){slip.rotation.x=-pi/2-pi*b;slip.position.y=4.781+.116*sin(pi*b)}}
}
function keys({root,frame,action}){
 frame(0,[198.666,1.028,1.672],[198.805,.935,.946],54)
 frame(1,[203.288,1.944,-1.445],[203.155,1.739,-2.41],46)
 frame(2,[213.431,1.136,-7.908],[213.594,1.313,-10.421],45)
 action(0,'Slide cover','The locker records every opening, even if the key is put straight back.','can',.641)
 const box=group(root,198.812,.947,.947)
 part(box,'Sign-out terminal',g=>{
  g.round(0,0,0,.633,.432,.06,lead)
  for(let i of [-1,1])g.box(0,.221*i,.039,.66,.023,.07,0x684d33)
  for(let s of [-1,1])for(let t of [-1,1])pin(g,.292*s,.183*t,.032,.012)
 })
 card(box,0,0,.033,.532,.39,[],buff,d=>{
   d.text('R2     /    SPARE',.5,.158,.089)
   d.text('00:01',.5,.441,.211,rust)
   d.text('Liao',.465,.773,.156,ink,'italic')
   d.stamp('RD 17',.78,.792,.334)
 })
 const cover=group(box,0,0,.061)
 part(cover,'Locker lid',g=>{
   g.round(0,0,0,.598,.417,.034,0x9e572e)
   for(let k=0;k<4;k++)g.round(.221+k*.012,0,.02,.008,.224,.011,0x733b23)
 })
 card(cover,-.028,0,.02,.38,.218,[],buff,d=>d.text('R – 2',.5,.5,.274))
 for(let j=0;j<4;j++){
   const x=202.762+j*.269
   card(root,x,1.687,-2.439,.215,.413,[],j===1?buff:milk,d=>{
     d.text(['RD 03','RD 17','RD 07','RD 06'][j],.5,.135,.176)
     d.text(['21:15','23:38','19:36','22:37'][j],.5,.332,.172)
     d.rect(.122,.517,.762,.028,rust)
     if(j===1)d.rect(.398,.514,.224,.037,buff)
     d.text(['23:12','03:20','00:25','05:44'][j],.5,.67,.174)
     d.bars(.147,.8,.712,.112)
   },372)
 }
 // Riveted route plate and reflective tape, just below the unbroken stripe.
 const van=group(root,213.731,1.036,-10.414)
 part(van,'Door slide',g=>{
   for(let s of [-1,1]){
    g.round(s*.472,.269,.017,.25,.056,.039,0x4b504e)
    g.round(s*.472,.261,.028,.123,.019,.039,nickel)
    for(let j=0;j<4;j++)g.box(s*(.41+j*.173),-.166,.005,.142,.043,.006,egg)
   }
 })
 card(van,0,.264,.046,.447,.162,[],'#efc475',d=>{
   d.text('备 用    /    R 2',.5,.5,.124)
   d.rect(.017,.039,.966,.911,ink,.021,.009)
 })
 return {tick([a]){cover.position.x=-.505*a}}
}
function message({root,frame,action}){
 frame(0,[222.771,.707,41.624],[222.598,.124,41.07],41)
 frame(1,[227.411,.573,43.635],[227.42,.277,41.753],51)
 frame(2,[229.351,1.011,42.311],[229.118,.904,41.429],46)
 action(1,'Check the reverse','Hu left a note behind the arrow. He wanted the next driver to read it.','page',.755)
 const joint=group(root,222.615,.105,41.033)
 part(joint,'Folded hinge',g=>{
    g.rod([0,0,-.047],[0,0,.094],.086,lead,true)
    g.hoop(0,0,.089,.075,.005,nickel)
    pin(g,0,0,.098,.023)
    for(let i of [-1,1])pin(g,i*.05,0,.092,.009)
    g.round(-.231,.038,.095,.265,.173,.026,0xf1c77d,[0,0,-.221])
 })
 card(joint,-.229,.04,.111,.259,.144,[0,0,-.221],buff,d=>{
   d.text('封 闭  /  CLOSED',.5,.274,.099,ink)
   d.text('00:00',.5,.691,.179,rust)
 })
 const flip=group(root,227.418,.201,41.818)
 part(flip,'Flip board',g=>{
   g.round(0,0,0,2.737,.612,.038,0x884224)
   g.rod([-1.487,0,0],[1.467,0,0],.021,brass,true)
 })
 card(flip,0,0,.022,2.71,.59,[],'#813826',d=>{
   d.rect(.014,.052,.972,.897,buff,.014,.005)
   d.text('货  车    →',.5,.396,.083,milk)
   d.text('DELIVERIES      /      EAST GATE',.5,.761,.032,buff)
 },1136)
 card(flip,0,0,-.022,2.71,.59,[pi,0,0],buff,d=>{
   d.text('STREET    /    CHECK IN',.5,.31,.053)
   d.text('Side spur unmanned    —   Hu',.5,.718,.048,rust,'italic')
 },1136)
 // The old call switch sits behind the sign. This projecting bracket gives
 // both the operator and the player a clear view of the request lamp.
 const call=group(root,229.125,.858,41.426,[0,.208])
 part(call,'Marshal station',g=>{
   g.round(-.091,0,-.133,.339,.277,.213,lead)
   g.round(0,0,0,.358,.536,.114,0xb75b3a)
   g.rod([0,.114,.057],[0,.114,.079],.108,night,true)
   g.hoop(0,.114,.08,.094,.009,brass)
   for(let i=-2;i<=2;i++)g.box(.036*i,-.193,.058,.014,.044,.007,lead)
 })
 const lit=coat(call,'Request pulse',new T.SphereGeometry(.085,38,17),0xffb332,{emissive:0xff6f0a,emissiveIntensity:2})
 lit.position.set(0,.116,.074);lit.scale.z=.579
 card(call,0,-.085,.061,.283,.133,[],buff,d=>{
   d.text('00:05',.5,.323,.178);d.text('R E Q U E S T',.5,.738,.079,rust)
 })
 return {tick([,b],t){
  const u=t%1.76
  lit.material.emissiveIntensity=u<.201||u>.39&&u<.591?3.037:.074
  flip.rotation.x=b*pi;flip.position.z=41.818+.322*sin(pi*b)
 }}
}
export const last={'05A':bars,'05B':keys,'05C':message}
