// A pocket comparator. The two wheels are independent and accept buttons, swipes,
// or left/right on the focused control. The preview is drawn from their actual positions.
const ink='#1e4849',amber='#e09849',red='#ae4b32',paper='#fff5d9',teal='#2e7770'
const path=(d,f='none',s=ink,w=2.5)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>'
const rect=(x,y,w,h,f='none',r=3,s=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>'
const circle=(x,y,r,f='none',s=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="2"/>'
const mark=(x,y,f,size=18,fill=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="ui-monospace,monospace" font-size="'+size+'" font-weight="600" fill="'+fill+'">'+f+'</text>'
const reps=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
const oval=(x,y,w,h,f,s=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+f+'" stroke="'+s+'" stroke-width="2.3"/>'
const pin=(x,y,txt,p=teal)=>circle(x,y,13,p)+mark(x,y+5,txt,15,paper)
const stripes=(n,x,y,w,h=4,gap=6,c=ink)=>reps(n,i=>rect(x,y+i*gap,w,h,c,0,c))
function graphic(f,a,b,A,B){
 let drawing=''
 const bill=(x,y,k)=>'<g transform="translate('+x+' '+y+') rotate('+k+')">'+rect(-21,-13,42,26,paper,2)+path('M-17 -8h34M-16 7h18')+circle(12,5,5,amber)+'</g>'
 const face=(x,y,c=ink)=>circle(x,y,7,c)+path('M'+(x-11)+' '+(y+23)+'q0 -11 11 -11q11 0 11 11Z',c)
 const tab=(x,txt)=>rect(x,11,56,57,paper)+mark(x+28,41,txt,16)+path('M'+(x+10)+' 51h35 M'+(x+10)+' 57h23','none',teal,1.6)
 switch(f){
 case '01A':
   drawing=rect(25,21,74,39,red,6)+oval(62,59,36,8,red)+oval(62,21,37,10,paper)+oval(62,21,23,5,red)
   if(a===1)drawing+=path('M25 20l7 9 7 -4L37 35L26 36',paper)
   if(a!==2)drawing+=path('M49 42q10 -13 23 -1l9 -6v13l-9 -5q-13 12 -23 -1Z',amber,ink,1.4)+circle(55,41,1.6,ink)
   if(b===0)drawing+=reps(5,i=>oval(185,58-i*7,24,8,amber))
   if(b===1)drawing+=circle(176,33,14,amber)+circle(176,33,6,paper)+path('M188 40l26 21m-7 -6l-4 6m-3 -11l-5 6','none',ink,6)
   if(b===2)drawing+=reps(3,i=>bill(174+i*10,47-i*7,i*8-17))
   break
 case '01B':
   drawing=rect(25,11,79,55,paper)+face(47,31)+mark(82,46,['V','47','P'][a],19)+path('M31 18h67','none',teal,3)
   drawing+=rect(151,11,81,55,paper)+mark(192,44,['18:00','18:50','24 H'][b],18)
   if(!b)drawing+=path('M148 61L233 14','none',red,4)
   break
 case '01C':
   drawing=face(57,32)+rect(37,8,33,61,amber)+mark(53,45,['P','Q','M'][a],20)+pin(194,35,['47','C','D'][b])
   drawing+=path('M78 38h85m-10 -8 10 8 -10 8','none',red,2)+path('M174 57h40')
   break
 case '02A':
   drawing=rect(26,10,77,58,paper)+path('M32 22h65M32 54q13 -16 16 -8t20 0')
   if(a===2)drawing+=path('M71 47l12 -11 13 11h-3v9H74v-9Z',amber)
   else if(a===1)drawing+=rect(73,33,8,24,amber)
   else drawing+=rect(74,41,17,17)
   if(!b)drawing+=circle(189,39,25,amber)+path('M165 39h48M189 14v50M173 21q21 17 0 36M206 21q-21 17 0 36')
   else if(b===1)drawing+=path('M157 37q23 -31 48 0l13 -11v25l-13 -12q-24 27 -48 -2Z',teal)
   else drawing+=circle(170,39,13,amber)+path('M182 39h36m-12 0v8m9 -8v8','none',ink,4)
   break
 case '02B':case '02C':
   drawing=tab(36,f==='02C'?['—','1/2','2/2'][a]:['+','ID','Rx'][a])+tab(164,f==='02C'?['1/2','—','2/2'][b]:['P','R','G'][b])
   drawing+=path('M67 15Q124 -2 194 15','none',red)+rect(116,6,21,28,amber)+circle(127,19,4,paper)
   break
 case '03A':
   drawing=bill(52,33,-16)+bill(73,42,5)+mark(62,70,['B','W','Z'][a],13)
   drawing+=path('M170 55l-9 -21q0 -13 12 1V15q2 -9 8 -2v14 -17q4 -8 8 0v17 -16q5 -5 8 0v19 -12q8 -6 8 3v25l-6 13Z',teal)+stripes(2,170,41,34,3,7,amber)+mark(185,71,['K','W','Z'][b],13)
   break
 case '03B':
   drawing=rect(18,48,93,12,teal)+reps([1,0,2][a],i=>bill(63+(a===2?i*22-11:0),35,5))
   drawing+=reps([1,2,0][b],i=>face(190+(b===1?i*26-13:0),28))+path('M151 56h81','none',red,3)
   break
 case '03C':
   drawing=!a?path('M33 12h36v30l23 8q11 14 -3 14H32Z',amber)+path('M33 55h59'):a===1?bill(51,31,-11)+bill(71,45,12):stripes(4,39,21,45,7,10,teal)
   drawing+=reps(6,i=>pin(160+i%3*30,23+Math.floor(i/3)*32,i===4?['W','B','Z'][b]:i+1,i===4?red:teal))
   break
 case '04A':
   drawing=rect(12,19,103,42,ink)+reps(10,i=>rect(16+i*10,23,5,5,paper,1,paper)+rect(16+i*10,52,5,5,paper,1,paper))
   drawing+=reps(a,i=>circle(64+(a===2?i*27-14:0),40,8,amber))+rect(152,16,77,47,paper)+mark(190,48,[83,38,88][b],23)
   break
 case '04B':case '04C':{
   let lid=f==='04B'?b:[1,2,0][a]
   drawing=circle(61,39,30,teal)+circle(61,39,20,paper)+circle(61,39,6,amber)
   if(f==='04B'){
    if(a===0)drawing+=path('M37 49q18 31 45 7','none',amber,6)
    if(a===2)drawing+=rect(67,31,9,9,amber)
    drawing+=oval(190,43,36,15,ink)+oval(190,34,36,16,[amber,'#507ea3',paper][lid])+mark(190,39,['///','+','×'][lid])
   }else{
    drawing+=mark(61,45,['+','×','○'][a],17)
    drawing+=rect(145,18,92,43,ink)+reps([1,2,0][b],i=>circle(191+(!b?0:i*25-12),40,8,paper))
   }
   break}
 case '05A':case '05B':{
   const van=f==='05A'?a:[0,2,1][a]
   drawing=path('M12 52V21h71l19 19v12Z',paper)+path('M74 25v13h20L81 25Z',teal)+circle(33,53,8,ink)+circle(84,53,8,ink)
   if(van!==1)drawing+=path(van===0?'M19 36h47':'M19 36h18m11 0h18','none',amber,6)
   if(f==='05A')drawing+=rect(154,16,76,47,paper)+circle(164,25,4)+path(['M170 43h30','M170 43h19m10 0h19','M170 43h48'][b],'none',b?amber:'#c4bda9',7)
   else drawing+=rect(143,12,96,55,ink)+path(['M151 37h80','M151 51l17 -29 17 29 16 -29 24 29','M151 51h15V26h12v25h16V26h12v25h24'][b],'none',b===1?red:amber,4)
   break}
 case '05C':
   drawing=reps(3,i=>rect(39,9+23*i,54,16,i===a?amber:paper)+mark(66,21+23*i,['S','P','B'][i],12))
   drawing+=reps(3,i=>rect(160,9+23*i,54,16,i===b?teal:paper)+mark(187,21+23*i,['B','P','S'][i],12,b===i?paper:ink))
   drawing+=path('M93 '+(17+23*a)+'Q126 39 160 '+(17+23*b),'none',red,4)
   break
 case '06A':
   drawing=rect(14,12,100,55,paper)+face(39,28)+stripes(3,68,24,31,4,13,teal)
   drawing+=rect([23,64,47][a],a===2?10:17,a===2?24:37,a===2?15:43,ink)
   drawing+=rect(155,11,75,57,paper)+mark(192,49,['≡','□','△'][b],31)
   break
 case '06B':
   drawing=path('M26 60L60 10l34 50Z',paper)
   if(a!==1)drawing+=rect(a===2?36:73,34,12,9,amber,1)
   drawing+=rect(151,26,81,40,teal)+path('M148 25l44 -15 43 15Z',amber)+mark(191,53,['II','N','S'][b],22,paper)
   break
 case '06C':
   drawing=rect(44,8,35,64,paper)+stripes([3,2,1][a],46,11,31,7,13,amber)
   drawing+=path('M17 56q9 8 17 0t17 0 17 0 17 0 17 0v13H17Z',teal)
   drawing+=path('M153 40l13 17h46l17 -17Z',teal)+rect(173,27,22,13,amber)
   drawing+=path(['M166 16h49m-9 -7 9 7 -9 7','M176 14h23','M215 16h-49l9 -7m-9 7 9 7'][b],'none',red,3)
   break
 }
 return '<svg viewBox="0 0 254 78" aria-hidden="true">'+drawing+'</svg>'
}
export function comparator(caseFrame,proof,clues,move,commit){
 const host=document.querySelector('.comparator')
 let wheels=[0,0],directions=[0,0]
 let gesture=null
 function paint(){
  let [a,b]=wheels
  host.querySelector('.drawing').innerHTML=graphic(caseFrame.id,a,b)
  proof.tracks.forEach((track,i)=>{
   const row=host.querySelectorAll('.wheel')[i]
   row.querySelector('strong').textContent=track.values[wheels[i]]
   row.querySelector('small').textContent=track.label+'　·　'+(wheels[i]+1)+'/3'
   row.querySelector('.stud').style.transform='translateX('+wheels[i]*13+'px)'
  })
 }
 function turn(i,k){
   wheels[i]=(wheels[i]+3+k)%3
   directions[i]++;host.querySelector('.mismatch').textContent=''
   paint();move()
 }
 for(const [i,row]of Array.from(host.querySelectorAll('.wheel')).entries()){
   row.querySelectorAll('button').forEach((button,k)=>{
    button.addEventListener('click',()=>turn(i,k?1:-1))
    button.addEventListener('keydown',e=>{
     if(e.key==='ArrowLeft'||e.key==='ArrowRight'){turn(i,e.key==='ArrowLeft'?-1:1);e.preventDefault()}
    })
   })
   row.addEventListener('pointerdown',e=>{gesture=e.target.closest('button')?null:[i,e.clientX]})
   row.addEventListener('pointerup',e=>{if(gesture?.[0]===i&&Math.abs(e.clientX-gesture[1])>32)turn(i,e.clientX>gesture[1]?-1:1);gesture=null})
 }
 document.querySelector('#testEvidence').onclick=()=>{
  const wrong=commit([...wheels])
  if(wrong>=0)host.querySelector('.mismatch').textContent=proof.tracks[wrong].hint
 }
 paint()
}
export function board(proof,clues,image){
 const row=t=>'<div class="wheel"><button aria-label="Previous option for '+t.label+'">‹</button><div><small></small><strong aria-live="polite"></strong><i><i class="stud"></i></i></div><button aria-label="Next option for '+t.label+'">›</button></div>'
 return '<div class="comparator"><section><div class="drawing"></div>'+proof.tracks.map(row).join('')+'<div class="mismatch" aria-live="polite"></div></section>'+
 '<div class="testimony"><img src="'+image+'" alt="Exposure from the current case"><h3>Field notes</h3>'+clues.map(c=>'<p><b>'+c.speaker+'</b>　'+c.text+'</p>').join('')+'</div></div>'
}
