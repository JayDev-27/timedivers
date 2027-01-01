// Local index for the file:// study viewer. The private script and all of
// its source media live in references/, which is excluded from the build.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
export function compileAtlas(){
 const catalog='references/INDEX.json'
 if(!existsSync(catalog)){
  console.log('No optional references folder. The public viewer shows location captures.')
  return
 }
 const records=JSON.parse(readFileSync(catalog,'utf8'))
 const known=new Set(),seen=new Set()
 const plates=records.map(p=>{
   const {id,title,creator,license,license_url:terms,source,note,description,path,width,height,bytes,group,sha256,feature,category}=p
   if(!path.startsWith('references/')||path.includes('..')||!existsSync(path))throw new Error('Unavailable plate '+id)
   const digest=createHash('sha256').update(readFileSync(path)).digest('hex')
   if(digest!==sha256||seen.has(digest)||known.has(id))throw new Error('Unexpected plate '+id)
   known.add(id);seen.add(digest)
   const area=group==='Concept'?'archived concepts':path.split('/')[group==='Supplied'?1:2].replace(/^\d+_/,'').replaceAll('_',' ')
   return {id,title:title.replace(/\.(jpg|png|jpeg|webp)$/i,''),creator,license,terms,source,note:note?.replace(/\.\.$/,'.'),description,group,path,width,height,bytes,sha256,feature,area,category}
 })
 // Optional WebGL captures are comparisons, never counted as studies.
 const comparisons=[
  ['lounge','Studio lounge · daylight','L01'],['night','Studio lounge · night','L01'],
  ['reception','Reception · afternoon','L01'],['archive','Archive and cabinet','L01'],
  ['lu-print','Lu Guang · print inspection','L01'],['qiao','Qiao Ling · counter','L01'],
  ['readers','The handoff','L01'],['team','Studio portrait · self-timer','L01'],['eyes','Lu Guang · the link','L01'],
  ['landing','Basin landing','L22']
 ].map(([name,title,place])=>({id:'webgl-'+name,title,place,path:'references/12_research_notes/captures/'+name+'.jpg'})).filter(r=>existsSync(r.path))
 const rows=JSON.stringify(plates).replaceAll('<','\\u003c')
 writeFileSync('references/atlas-local.js','window.studyLibrary='+rows+';\nwindow.studyComparisons='+JSON.stringify(comparisons)+';\n')
 console.log('Checked '+known.size+' study records. Open plan/atlas/index.html to view.')
}
compileAtlas()
