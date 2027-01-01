import {streetGraph} from '../src/route.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const data=JSON.parse(readFileSync(new URL('../plan/data/district.json',import.meta.url),'utf8'))
const planner=streetGraph(data)
let n=0
for(let bike of [false,true])for(let a of data.places)for(let b of data.places){
 if(a===b)continue
 const line=planner.search(a.at[0],a.at[2],b.id,bike)
 assert.ok(line,a.name+' to '+b.name)
 assert.ok(line.meters>0&&line.meters<1450)
 assert.deepEqual(line.points.at(-1).map(Math.round),[b.at[0],b.at[2]].map(Math.round))
 if(bike&&b.id!=='L08')assert.ok(!line.steps)
 n++
}
console.log(n+' walks and rides to all district entrances')

