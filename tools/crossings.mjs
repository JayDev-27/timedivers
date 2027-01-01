import {advance,planCrossing,landingZ,moorings} from '../src/steer.js'
import assert from 'node:assert/strict'
const docks=[-208,1.5,207]
let n=0,seed=8718,fail=[],max=0
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function cross(x,z,heading,speed,goal,dt){
 const b={x,z,heading,speed,time:0,turn:0,target:{x:goal}}
 b.route=planCrossing(b,b.target)
 let arrived=false
 for(let i=0;i<83/dt;i++){
  let res=advance(b,dt)
  if(res==='arrived'){arrived=true;max=Math.max(max,b.time);break}
 }
 if(!arrived&&fail.length<6)fail.push({x,z,goal,dt,fin:[b.x,b.z],next:b.route[0]})
 if(arrived)assert.ok(Math.hypot(b.x-goal,b.z-landingZ)<4)
 n++
}
for(let dt of [.00833,.0167,.0333,.081])for(let x of docks)for(let to of docks)if(x!==to)cross(x,landingZ,x>202?-1.169:1.169,0,to,dt)
for(let j=0;j<1900;j++){
 let x=r()*560-270,z=193.8+r()*108.6
 if(moorings.some(([u,v,q])=>Math.hypot(x-u,z-v)<q-.8))continue
 cross(x,z,r()*6.283,-2+r()*14,docks[j%3],.0167+r()*.064)
}
console.log({runs:n,longestSeconds:Math.round(max),failedExamples:fail});assert.deepEqual(fail,[])

