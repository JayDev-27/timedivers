// Bake only our own empty WebGL rooms into the glass display atlas.
// Running this tool needs the local preview and the same dependencies as contact-print.cjs.
const {execFileSync}=require('node:child_process'),path=require('node:path')
const sharp=require('sharp')
const views='grocer,-26.846,-2.237,-27.107,1.5,-5.48 bread,-52.215,-2.392,-52.211,1.465,-5.48 tea,-8.201,-2.104,-8.089,1.424,-5.691 books,30.253,-2.102,30.128,1.344,-6.066 pantry,-40.811,-3.348,-44.203,1.582,-3.365 bun,9.547,-1.524,9.531,1.442,-5.36 green,30.307,17.647,27.879,1.614,15.696 pharma,49.627,-113.951,50.256,5.417,-116.283 lounge,1.453,-9.392,-.747,1.439,-14.73 store,28.462,-1.871,29.589,1.438,-6.323 loftstudy,2.617,-4.383,-3.535,4.864,-1.55 filing,122.347,34.635,125.68,1.562,37.4 assemblycase,-116.154,-152.984,-113.455,14.079,-153.026 trees,-28.952,12.384,-21.334,3.479,3.339 street,5.733,10.634,-2.981,2.909,.064 espresso,-39.414,-3.318,-39.599,1.55,-7.513'.split(' ')
async function bake(){
 const OUTPUT=process.env.OUTPUT||'output/checks/window-studies'
 if(!process.env.REUSE)execFileSync(process.execPath,['tools/scout.cjs',...views],{env:{...process.env,W:804,H:576,OUTPUT,CLEAN:1,EMPTY:1,PARAM:'?first',PREFIX:'pt'},stdio:'inherit'})
 const images=await Promise.all(views.map(async (s,i)=>({
  input:await sharp(path.join(OUTPUT,'pt'+s.split(',')[0]+'.jpg')).resize(500,372,{fit:'cover'}).extend({top:6,bottom:6,left:6,right:6,extendWith:'copy'}).png().toBuffer(),
  left:i%4*512,top:Math.floor(i/4)*384
 })))
 await sharp({create:{width:2048,height:1536,channels:3,background:'#282e2d'}}).composite(images).jpeg({quality:94,chromaSubsampling:'4:4:4'}).toFile('assets/runtime/window-rooms.jpg')
}
bake().catch(e=>{console.error(e);process.exitCode=1})
