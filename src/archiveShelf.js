// The two shelves are measured from the cabinet mesh in its final world
// transform. A private random stream preserves the rest of the street.
import {B,C,instance as I,pi,solid,label} from './engine.js'
import {stream} from './sprigs.js'
import {disk} from './props.js'
const dark=0x293036,ivory=0xf6e5cc,brass=0xc49c55
export function archiveShelf(){
 const x=-4.228,z=-13.493,r=stream(134683),lower=1.365,upper=1.854
 solid(x,z,.392,.916,.256,2.39)
 // Six albums with paper labels, split with cloth binding tapes.
 let edge=z-.373
 for(let i=0;i<6;i++){
  const h=.294+r()*.086,d=.036+r()*.033,u=edge+d*.5
  const c=[0x609494,0x434a4b,0x96443c,0x4c7465,0x395583,0x384f55][i]
  B(x,lower+h*.5,u,.216,h-.014,d-.006,0xc4b59f)
  for(let s of [-1,1])B(x,lower+h*.5,u+s*(d-.004)*.5,.235,h,.004,c,'twill')
  I('round',x+.112,lower+h*.5,u,.037,h,d,c,'twill')
  for(const q of [.085,.212,.918])B(x+.132,lower+q*h,u,.004,.005,d*.973,brass,'metal')
  B(x+.133,lower+.65*h,u,.004,.085,d*.793,ivory)
  for(let j=0;j<3;j++)B(x+.135,lower+.65*h+.016*j,u,.004,.006,d*(.336+r()*.356),dark)
  edge+=d+.006
 }
 for(let i=0;i<2;i++){
  const y=lower+.052+i*.107,d=z+.22
  B(x,y,d,.246,.102,.292,i?0x7e6249:0x4b4644,'twill')
  B(x,y+.036,d,.255,.021,.298,i?0xad8862:0x69574d,'twill')
  B(x+.126,y-.008,d,.009,.049,.111,brass,'metal')
  B(x+.132,y-.008,d,.007,.037,.098,ivory)
  B(x+.136,y-.011,d,.003,.009,.069,dark)
 }
 // A compact rangefinder with a knurled wheel and two nested lens rings.
 const v=z+.223,y=lower+.214
 I('round',x,y+.052,v,.076,.106,.162,dark,'twill')
 B(x,y+.102,v,.08,.019,.163,0xa0a59e,'metal')
 B(x,y+.005,v,.078,.01,.162,0x979992,'metal')
 B(x+.039,y+.086,v-.048,.019,.019,.036,dark)
 B(x+.051,y+.086,v-.048,.009,.015,.031,0x48656f,'glass')
 disk(x,y+.117,v+.055,.018,.012,dark,'metal')
 disk(x,y+.117,v-.053,.011,.01,brass,'metal')
 for(let [a,k,c]of [[.042,.039,0x999895],[.053,.035,dark],[.061,.033,0x92958e],[.074,.031,dark],[.082,.027,0x636b68],[.087,.022,0x143844]]){
  C(x+a,y+.046,v+.009,k,.014,c,'metal',0,0,pi*.5)
 }
 // Film boxes, spools and a paper stock card fill the top tray.
 for(let i=0;i<4;i++){
  const d=z+.02+i*.087
  for(let j=0;j<(i%3===1?2:3);j++){
   const h=upper+.052+j*.105,c=i<2?0xe99427:0x388264
   B(x+.022,h,d,.157,.104,.084,c)
   B(x+.101,h-.018,d,.004,.019,.083,i<2?0x983b26:0xe3cb74)
   B(x+.103,h+.016,d,.004,.016,.057,ivory)
  }
 }
 for(let [j,k]of [[0,3],[1,2]]){
  for(let i=0;i<k;i++){
   const d=z-.306+j*.147,h=upper+.023+i*.049
   disk(x,h,d,.068,.046,0x838d89,'metal')
   disk(x,h+.017,d,.069,.011,0xb3ae92,'metal')
  }
 }
 B(x+.169,upper+.079,z-.239,.013,.087,.241,0x594436,'honey')
 label(x+.177,upper+.081,z-.239,.226,.077,'彩 色 胶 卷','#253731','#f5e5bd',pi*.5,'COLOR NEGATIVE')
}
