import {T,group,pi,cos,sin,abs,pow,clamp,scene,imprint,part,coat,cyl,pin,pad,card,folder,wire,ticket,flat,north,egg,brass,ruby,nickel,blue,lead,teal,night,straw,ink,rust,milk,buff,sage,brown} from './kit.js'
import {silver} from './silver.js'
// Hand-off behind the player, only visible in the silver of the cart mirror.
function crossing(root,x,y,z){
 const shadow=group(root,x,y,z)
 const wrist=group(shadow,-.26,.066,0,[0,.05,-.22])
 part(wrist,'Striped foreman’s glove',g=>{
    const cloth=0x233641
    g.rod([-.08,.005,0],[-.766,.201,.032],.093,0x283038,true)
    g.rod([-.195,.04,0],[-.071,.003,0],.102,0x397680,true)
    g.rod([-.11,.011,0],[.014,0,0],.061,cloth,true)
    for(let j=0;j<3;j++)g.rod([-.063+j*.03,0,0],[-.051+j*.03,0,0],.066,0xd8b677,true)
    g.orb(.058,.002,.016,.081,.057,.039,cloth)
    for(let j=0;j<4;j++){
     const y=-.041+j*.027
     wire(g,[[.094,y,.012],[.144,y-.002,.034],[.189,y-.005,.031],[.204,y-.009,.018]],.014,cloth)
     g.rod([.097,y,.022],[.123,y,.032],.0143,0xe5cd99,true)
    }
    wire(g,[[.028,.028,-.004],[.078,.056,-.035],[.124,.039,-.042],[.143,.029,-.036]],.022,cloth)
    g.orb(.146,.028,-.036,.021,.021,.022,cloth)
 })
 ticket(wrist,.236,0,0,.264,.156,north,'02','05:30','渡 轮   /   WEST PIER')
 const second=group(shadow,.33,-.023,0,[0,-.1,.082])
 part(second,'Cook’s apron and pass',g=>{
   g.rod([.581,.6,.195],[.517,-.983,.244],.217,0xd8c6a8,true)
   g.rod([.326,-.133,.031],[.015,-.041,.016],.057,0xeabea7,true)
   g.orb(-.066,-.014,.012,.103,.044,.04,0xefc1a8)
   for(let i=0;i<4;i++)wire(g,[[-.09,-.031,.023-i*.019],[-.144,-.02,.042-i*.018],[-.182,-.006,.032-i*.018]],.012,0xf4c7ac)
   wire(g,[[-.028,-.023,-.013],[-.064,.031,-.027],[-.125,.043,-.038]],.018,0xf4c7ac)
 })
 ticket(second,-.164,.012,.006,.267,.124,[0,pi,-.231],'01','05:30','渡 轮   /   WEST PIER')
 shadow.traverse(o=>{if(o.isMesh)o.layers.set(7)})
 return {wrist,second}
}
function tower({root,action,frame}){
 frame(0,[-168.885,2.216,-100.321],[-169.042,2.368,-101.752],32)
 frame(1,[-159.958,1.771,-98.522],[-159.971,1.711,-99.375],37.8)
 frame(2,[-159.793,1.389,-98.582],[-159.923,1.043,-99.008],39)
 action(1,'Watch handoff','Look in the little round mirror. His hands are out of shot everywhere else.','page',1.465)
 const base=group(root,-169.032,2.466,-101.805)
 part(base,'Lamp cage',g=>{
  g.hoop(0,0,.051,.154,.012,brass)
  for(let s of [-1,1])wire(g,[[s*.152,0,.031],[s*.105,0,.135],[0,0,.167],[-s*.09,0,.142]],.005,lead)
  g.round(0,-.281,.01,.407,.16,.034,0x1c3742)
  for(let s of [-1,1])pin(g,.177*s,-.28,.024,.011)
 })
 card(base,0,-.278,.028,.324,.127,[],'#284852',d=>{d.text('05:12    ~    05:15',.5,.32,.089,milk);d.text('灯 检   /   TEST',.5,.724,.074,buff)})
 const pane=silver(root,-159.965,1.694,-99.393,.545,.545,0,true)
 const {wrist,second}=crossing(root,-159.981,1.616,-98.875)
 ticket(root,-159.936,1.048,-99.024,.294,.154,[-pi/2,.089,0],'02','05:30','早 班    /   WEST PIER')
 part(root,'Pass punch',g=>{
  for(let n=0;n<2;n++)g.rod([-159.819,1.048,-99.055+n*.055],[-159.819,1.049,-99.055+n*.055],.012,0x49322a,true)
  wire(g,[[-159.962,1.632,-99.472],[-160.203,1.632,-99.454],[-160.308,1.641,-99.582]],.014,brass)
 })
 return {tick([,a],t){
   wrist.position.x=-.633+a*.379
   wrist.rotation.z=-.397+.26*a+.016*sin(3*t)
   second.position.x=.491-.154*a
   pane.draw(t)
 },exit:pane.exit}
}

export const quay={'03A':tower,'03B':ferry,'03C':loft}

function ferry({root,action,frame}){
 frame(0,[-225.165,-.741,-107.718],[-225.113,-1.118,-108.079],39)
 frame(1,[-226.876,.168,-106.373],[-227.08,.407,-108.446],36)
 frame(2,[-222.665,.359,-104.45],[-223.075,1.376,-108.409],41)
 action(0,'Fan the tickets','One green light. How many tickets did the reader take?')
 const x=-225.1
 const papers=group(root,x,-1.139,-108.058)
 pad(papers,0,-.008,0,.38,.41)
 const ticket2=group(papers,0,.009,0)
 ticket(papers,-.005,0,-.017,.249,.129,flat,'02','05:30','渡 轮  /  PIER 01')
 ticket(ticket2,.003,.001,.005,.241,.128,flat,'01','05:30','渡 轮  /  PIER 01')
 for(const paper of [papers,ticket2])part(paper,'Pier punches',g=>{
   for(let i of [-1,1])g.rod([.104,.002,i*.026],[.104,.004,i*.026],.009,0x183239,true)
 })
 const screen=group(root,-227.078,.396,-108.441)
 part(screen,'Guard station display',g=>{
   g.round(0,-.003,-.012,1.478,1.014,.034,0x283842)
   for(let i=0;i<4;i++)g.orb(.557+i*.034,-.48,.005,.009,.009,.008,i?brass:teal)
 })
 const feed=card(screen,0,.008,.009,1.369,.886,[],'#182929',d=>{
   d.rect(.043,.086,.918,.737,'#677981')
   for(let i=0;i<13;i++)d.rect(.061+i*.069,.09,.002,.738,'#586472')
   for(let j=0;j<4;j++)d.rect(.059,.097+j*.218,.889,.003,'#354b5a')
   d.rect(.38,.167,.023,.655,buff)
   d.rect(.378,.173,.006,.648,rust)
   for(let y of [.234,.683]){
     d.rect(.163,y,.594,.046,'#35434b')
     d.rect(.136,y-.049,.589,.093,'#a2b9be',.016)
     d.circle(.204,y,.021,'#99f6c8')
     d.rect(.431,y-.02,.158,.018,'#dfecea')
   }
   d.text('WEST FERRY   /   GATE   01',.292,.127,.027,'#192535')
   d.text('05:26:00',.817,.128,.034,'#192535')
   d.text('PASSES    02',.209,.913,.038,buff)
   d.text('SENSOR    01',.78,.913,.038,'#97e4d3')
   for(let i=0;i<123;i++)d.rect(.034,.094+i*.0057,.933,.0013,'#13231e2f')
 },928,{emissive:0x142121})
 const figure=group(screen,-.24,.039,.014)
 part(figure,'Overhead gate trace',g=>{
  g.orb(-.07,-.048,0,.113,.045,.002,0x323639,[0,0,.334])
  g.orb(0,0,.004,.035,.081,.003,0xd5bc84)
  g.orb(.012,0,.007,.031,.031,.002,0x253745)
  g.round(.062,.057,.005,.068,.029,.006,0xf2e8bc)
  g.round(.068,.077,.005,.065,.028,.006,0xcadbe8)
 })
 part(root,'Watch count',g=>{
   g.rod([-222.706,1.392,-108.441],[-222.706,.527,-108.441],.017,brass)
   g.rod([-223.512,1.392,-108.441],[-223.512,.527,-108.441],.017,brass)
 })
 card(root,-223.087,.913,-108.412,1.645,.62,[],'#e4c18a',d=>{
  d.text('西 港    /    LOFT CHECK',.5,.212,.067)
  d.text('06   •   05:41',.312,.62,.068)
  d.text('2  MIN  EARLY',.782,.597,.052,rust)
  d.path([[.591,.362],[.591,.8]],.006)
 })
 return {tick([a],t){
  ticket2.position.z=a*.105
  ticket2.rotation.y=-a*.261
  papers.position.z=-108.058-.043*a
  figure.position.x=-.445+((t*.261)%1)*.92
  figure.position.y=.042+.008*sin(t*8)
 }}
}
function loft({root,frame,action}){
 frame(0,[-208.317,-1.791,43.556],[-208.666,-2.242,42.938],49)
 frame(1,[-211.192,-.71,41.87],[-211.279,-.751,39.486],32)
 frame(2,[-214.518,-1.106,43.432],[-214.953,-1.134,42.662],46)
 action(2,'Slide the tab','He’s reaching for the last tag. Who else can make the count?','cup')
 // The numbered boot belongs to the permanent set on West Pier.
 for(let i=0;i<6;i++){
   const tag=group(root,-211.883+i*.25,-.729,39.452,[0,0,.066*sin(i*4.24)])
   part(tag,'Pay tally',g=>{
    wire(g,[[0,.127,0],[.045,.215,-.094],[0,.252,-.138],[-.071,.553,-.168],[-.088,.863,-.215]],.006,0xad793a)
    g.round(0,0,0,.185,.299,.015,0xd6b472)
    g.hoop(0,.112,.005,.016,.0038,brass)
   })
   card(tag,0,-.013,.01,.177,.232,[],buff,d=>{
    d.text('0'+(i+1),.5,.231,.334)
    d.text('8 h',.485,.57,.167)
    d.stamp('欠　薪',.496,.786,.681,-.105)
   },256)
 }
 const plate=group(root,-215.049,-1.173,42.649)
 part(plate,'Two signatures',g=>{
    g.round(0,0,0,.249,.402,.062,blue)
    g.round(0,.029,.037,.198,.27,.023,0x0e2630)
    for(let s of [-1,1])pin(g,s*.097,-.152,.037,.013)
 })
 card(plate,0,.035,.055,.178,.239,[],milk,d=>{
   d.text('1 + 1',.5,.176,.188)
   d.rules(.339,.792,3)
   d.text('05:39',.5,.674,.169,rust)
 })
 const tab=group(plate,0,.057,.067)
 part(tab,'Check tag',g=>g.round(0,0,0,.202,.229,.017,0xe6a147))
 card(tab,0,0,.009,.178,.207,[],'#e5aa48',d=>{
  d.text('02',.5,.334,.323);d.text('核　查',.5,.637,.127);d.text('COUNTER',.5,.848,.113)
 })
 return {tick([,,c]){tab.position.y=.042+.19*c}}
}
