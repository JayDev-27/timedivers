// Run with Node 18+. This suite uses the same rules as the browser and writes no user saves.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {fresh,exposure,readClue,reconnect,aimTime,revisit,compare,count,restore,save} from '../src/investigation.js'
const data=name=>JSON.parse(fs.readFileSync(new URL('../plan/data/'+name+'.json',import.meta.url)))
const cases=data('cases'),proofs=data('reconstructions'),layout=data('evidence')
const slot=new Map()
globalThis.localStorage={setItem:(k,v)=>slot.set(k,v),getItem:k=>slot.get(k)}
let assertions={cases:0,frames:0,exposureOrders:0,firstDecisions:0,pairSettings:0,boardAccepts:0,restored:0}
const permutations=[[0,1,2],[1,0,2],[0,2,1],[2,0,1],[2,1,0],[1,2,0]]
const shot={image:'data:image/jpeg;base64,VEVTVA==',pose:[0,0,0,1.66,-4]}
for(const c of cases){
 assertions.cases++
 assert.equal(restore(c,proofs).id,c.id)
 for(const f of c.frames){
  assertions.frames++
  const proof=proofs[f.id]
  assert.equal(layout[f.id].views.length,2)
  assert.equal(layout[f.id].clues.length,3)
  assert.equal(new Set(layout[f.id].clues.map(n=>n.name)).size,3)
  assert.ok(proof.title&&proof.tracks.length===2)
  const test=fresh(c.id)
  test.visits[f.id]=[0,1,2]
  let solutions=0
  for(let x=0;x<3;x++)for(let y=0;y<3;y++){
   const verdict=compare(test,f,proof,[x,y])
   if(verdict===-1)solutions++
   else assert.ok([0,1].includes(verdict))
   assertions.pairSettings++
  }
  assert.equal(solutions,1);assertions.boardAccepts+=solutions
 }
 for(let mask=0;mask<8;mask++)for(const order of permutations){
  const s=fresh(c.id)
  assert.equal(aimTime(s,c,c.frames[0].answer),'locked')
  assert.equal(exposure(s,c.frames[0],{},shot),false)
  for(let idx of order){
   let f=c.frames[idx],v=f.views[mask>>idx&1]
   assert.equal(exposure(s,f,v,shot),true)
   assert.equal(exposure(s,f,f.views[1-(mask>>idx&1)],shot),false)
  }
  assertions.exposureOrders++
  assert.equal(count(s),3)
  for(const [i,f]of c.frames.entries()){
   let q=proofs[f.id],pair=q.tracks.map(t=>t.index)
   assert.equal(aimTime(s,c,'99:99'),'invalid')
   for(const t of f.times)if(t!==f.answer)assert.equal(aimTime(s,c,t),'mismatch')
   assert.equal(aimTime(s,c,f.answer),'entered')
   assert.equal(readClue(s,f,2),false)
   assert.equal(compare(s,f,q,pair),-2)
   let first=mask%2
   assert.equal(readClue(s,f,first),true)
   assert.equal(readClue(s,f,first),false)
   assert.equal(readClue(s,f,1-first),true)
   assert.equal(reconnect(s,c),false)
   assert.equal(readClue(s,f,2),true)
   assert.equal(reconnect(s,c,0),false)
   assert.equal(compare(s,f,q,[(pair[0]+1)%3,pair[1]]),0)
   assert.equal(compare(s,f,q,pair),-1)
   if(i<2)assert.equal(reconnect(s,c),true)
   if(i===2)assert.equal(reconnect(s,c),false)
   assert.equal(save(s),true)
   assert.deepEqual(restore(c,proofs),s)
   assertions.restored++
  }
  for(let j=0;j<c.choices.length;j++){
   const alt=structuredClone(s)
   assert.equal(reconnect(alt,c,j),true)
   assert.equal(alt.ending,c.choices[j].rank)
   assert.equal(alt.links.length,3)
   assert.equal(reconnect(alt,c,j),false)
   assert.equal(save(alt),true)
   assert.deepEqual(restore(c,proofs),alt)
   assertions.firstDecisions++
   assert.equal(revisit(alt),true)
   assert.equal(count(alt),3)
   assert.equal(aimTime(alt,c,c.frames[2].answer),'entered')
   assert.equal(reconnect(alt,c,(j+1)%3),true)
   assert.equal(alt.roll.length,2)
  }
  let malformed=structuredClone(s)
  malformed.photos[c.frames[0].id].image='broken'
  save(malformed)
  assert.deepEqual(restore(c,proofs),fresh(c.id))
 }
}
assert.equal(assertions.cases,6);assert.equal(assertions.firstDecisions,864)
console.log(JSON.stringify(assertions,null,2))
if(process.argv.includes('--report'))fs.writeFileSync(new URL('../plan/validation/game-rules.json',import.meta.url),JSON.stringify(assertions,null,2)+'\n')

