import {group,part,card,ticket,still,dispose,scene,flat,brass,nickel,night,lead,pi,milk,buff,sage,rust,ink} from './traces/kit.js'
// Small objects left in trust. Each one can be seen again at the end.
export function packet(story,where=[-3.54,1.314,-2.468]){
 const root=group(scene,...where)
 root.name='Case '+story.id+' / Intake'
 const print=group(root,-.038,0,-.023,[0,-.136])
 part(print,'Photographic paper',g=>{
   g.box(0,0,0,.301,.003,.19,0xf4ebce)
   g.box(.011,-.002,-.009,.301,.002,.202,0xbfa171,[0,.14])
 })
 still(print,story.id,0,.002,-.005,.281,.158,flat)
 card(print,0,.002,.085,.268,.018,flat,buff,d=>{
    d.text('EGRET    /    '+story.id+'                       '+story.present,.5,.52,.039)
 },636)
 const left=group(root,.147,.008,.04,[0,.189])
 switch(story.id){
   case '01':
    ticket(left,-.021,.002,.019,.152,.068,flat,'47','18:35','铜  勺   /   DINNER')
    ticket(left,-.022,.003,.031,.151,.067,[-pi/2,.226,0],'48','18:39','铜  勺   /   DINNER')
    part(left,'Back door key',g=>{
      g.hoop(-.071,.01,.059,.028,.0021,nickel,[pi/2,0,0])
      g.hoop(-.048,.008,.033,.017,.0043,brass,[pi/2,0,0])
      g.box(-.048,.009,-.021,.011,.004,.083,brass)
      for(let a=0;a<4;a++)g.box(-.042,.008,-.058+a*.006,.013+(a%2)*.008,.004,.004,brass)
    });break
   case '02':
    card(left,0,.002,0,.157,.18,flat,milk,d=>{
      d.text('502',.5,.197,.147)
      d.text('Sun',.5,.561,.232,ink,'italic')
      d.path([[.614,.813],[.778,.702],[.908,.813]],.009)
      d.rect(.657,.789,.211,.136,ink,0,.008)
      d.rules(.069,.66,3)
    });break
   case '03':
    for(let i=0;i<2;i++)ticket(left,0,.001+.002*i,-.017+.039*i,.168,.091,[-pi/2,.141*i,0],'0'+(i+1),'05:30','西 港   /   FERRY')
    break
   case '04':
    part(left,'Leader',g=>{
     g.box(0,.002,0,.211,.002,.073,0x381d1a)
     for(let s of [-1,1])for(let i=0;i<13;i++)g.box(-.095+i*.016,.004,s*.031,.009,.001,.005,0xf5a357)
    });still(left,'east',-.043,.005,0,.082,.046,flat)
    still(left,'middle',.043,.005,0,.082,.046,flat);break
   case '05':
    part(left,'Loose enamel arrow',g=>{
      g.box(0,0,0,.193,.011,.112,0xbe532e)
      for(let s of [-1,1])g.orb(.078*s,.006,0,.006,.003,.006,lead)
    });card(left,0,.006,0,.128,.09,flat,'#ac4225',d=>d.text('→',.5,.42,.582,milk));break
   case '06':
    still(left,'glass',.024,.006,0,.204,.116,flat)
    part(left,'Black paper mask',g=>g.box(.058,.009,-.024,.048,.004,.044,night));break
 }
 return {root,exit(){dispose(root)}}
}
