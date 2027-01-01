// Produce a local script for recording sessions. No credentials or recordings.
import {readFileSync as read,readdirSync,writeFileSync as write} from 'node:fs'
import {scenarios} from '../src/scenarios.js'
import {lines,cast} from '../src/lines.js'
import {cueSheet,directions} from '../src/cues.js'
const data=name=>JSON.parse(read('plan/data/'+name+'.json','utf-8'))
const cases=data('cases'),evidence=data('evidence')
const sheet=[]
const phonetics={Qin:'Chin',Mei:'May',Hu:'Hoo',Li:'Lee',Du:'Doo',Wei:'Way',Bao:'Bow',Jun:'Joon',Yun:'Yoon','Cheng Xiaoshi':'Cheng Shyao Shur','RD 17':'R D seventeen','PENG · EXPIRED 18:00':'Peng. Expired at eighteen hundred','18:50':'eighteen fifty'}
function add(key,speaker,text,pace){
 if(!text||!cast[speaker])throw Error('Speaker or line missing at '+key)
 if(sheet.some(r=>r.text===text&&r.speaker===speaker))return
 let spoken=text
 for(const [a,b] of Object.entries(phonetics))spoken=spoken.replaceAll(new RegExp('\\b'+a+'\\b','g'),b)
 // Remove invisible directional controls and use one apostrophe style.
 spoken=spoken.replaceAll('’',"'")
 sheet.push({key,speaker,text,...(spoken!==text?{spoken}:{}),...(pace?{pace}:{} )})
}
for(const [name,linesForActor] of Object.entries(lines)){
 for(const [k,line] of Object.entries(linesForActor))add(name+'_'+k,name,line)
}
for(const [i,a] of scenarios.entries()){
 const c=cases[i],id=c.id
 for(const k of ['report','secret','reaction','insight','protest','wish']){
  const actor=['report','secret','wish'].includes(k)?'qiao':k==='insight'?'lu':'cheng'
  add(id+'_'+k,actor,a[k])
 }
 for(const f of c.frames){
   cueSheet[f.id].forEach((line,j)=>add(f.id+'_'+j,j===1?'cheng':'lu',line))
   add(f.id+'_hint','lu',f.hint)
   directions[f.id].forEach((line,j)=>add(f.id+'_lead'+j,'lu',line))
   evidence[f.id].clues.forEach(({speaker,text},j)=>{
    const role=Object.keys(cast).find(n=>cast[n]===speaker)
    if(role)add(f.id+'_trace'+j,role,text)
   })
 }
 for(const k of ['saved','partial','unchanged']){
  add(id+'_'+k+'_0','qiao',a[k][0])
  add(id+'_'+k+'_1','lu',a[k][1])
 }
}
for(const file of readdirSync('src/traces').filter(n=>n.endsWith('.js')).sort()){
 const src=read('src/traces/'+file,'utf-8')
 for(const [,action,prompt] of src.matchAll(/action\(\d+,'([^']+)','([^']+)'/g)){
  add('prompt_'+action.replace(/\W+/g,'_'),'lu',prompt)
 }
}
if(new Set(sheet.map(r=>r.key)).size!==sheet.length)throw Error('Duplicate voice cue keys.')
const path=process.argv[2]
if(path)write(path,JSON.stringify(sheet,null,2)+'\n')
for(const speaker in cast){
 const files=sheet.filter(r=>r.speaker===speaker)
 console.log(cast[speaker],files.length,'lines,',files.reduce((n,r)=>n+(r.spoken||r.text).length,0),'characters')
}
console.log(sheet.length+' separate dialogue files')
