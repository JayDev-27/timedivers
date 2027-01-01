// Compile a static data mirror so the book and the visual index also work
// when opened directly from Finder. Edit the JSON and scenarios, not guide.js.
import {readFileSync,writeFileSync} from 'node:fs'
import {cueSheet} from '../src/cues.js'
import {scenarios} from '../src/scenarios.js'

function read(name){return JSON.parse(readFileSync('plan/data/'+name+'.json','utf8'))}
const {routes,axes,extent,seaLevel,streets}=read('district')
const {total,sheets}=read('survey')
const locations=read('locations').map(place=>({...place,floors:sheets[place.id].map(({name,height,open,grid,step})=>({name,height,open,grid,step}))}))
const cases=read('cases').map((story,i)=>{
 const {legs,meters,walkSeconds,optional,accessible}=routes[story.id]
 const routeInfo={meters,walkSeconds,optional,accessible,legs:legs.map(({start,end,meters})=>({start,end,meters}))}
 const {room,close,...dialogue}=scenarios[i]
 if(!dialogue.report||!routeInfo.meters)throw new Error('Incomplete file '+story.id)
 return {...story,routeInfo,dialogue}
})
const guide={production:read('production'),cueSheet,locations,cases,axes,extent,seaLevel,total,streets:streets.length,evidence:read('evidence'),reconstructions:read('reconstructions')}
const source='// Generated with node tools/book.mjs\nwindow.guide={\n'+Object.entries(guide).map(([key,value])=>key+':'+JSON.stringify(value).replaceAll('<','\\u003c')).join(',\n')+'\n};\n'
const file='plan/data/guide.js'
if(process.argv.includes('--check')){
 if(readFileSync(file,'utf8')!==source)throw new Error('Run node tools/book.mjs to refresh the local guide.')
}else writeFileSync(file,source)
console.log('Field guide • '+locations.length+' locations, '+cases.length+' casebooks and '+Object.keys(guide.reconstructions).length+' memory puzzles.')
