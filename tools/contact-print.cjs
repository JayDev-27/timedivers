// Build the in-game travel magazine texture sheet from 24 of our own WebGL views.
// Run after starting the preview. Requires playwright, sharp and Chrome.
const {execFileSync}=require('node:child_process'),path=require('node:path')
const sharp=require('sharp')
const shots='home L06 L14 L07 L04 L08 L10 L11 L12 L02 L15 L17 L19 L09 L20 d2sea,87,181,45,15,214 L03 L01 L13 L21 L22 d3lights,-71,181,-92,4,232 L16 L05'.split(' ')
async function build(){
 const OUTPUT=process.env.OUTPUT||'output/checks/cards'
 if(!process.env.REUSE)execFileSync(process.execPath,['tools/scout.cjs',...shots],{env:{...process.env,W:752,H:450,OUTPUT,CLEAN:1,PARAM:'?first',PREFIX:'plate'},stdio:'inherit'})
 const pages=await Promise.all(shots.map(async(s,i)=>({
  input:await sharp(path.join(OUTPUT,'plate'+s.split(',')[0]+'.jpg')).resize(252,152).png().toBuffer(),
  left:(i%4)*256+2,top:Math.floor(i/4)*156+2
 })))
 await sharp({create:{width:1024,height:936,channels:3,background:'#efe6cc'}}).composite(pages).jpeg({quality:91,chromaSubsampling:'4:4:4'}).toFile('assets/runtime/contact-print.jpg')
}
build().catch(e=>{console.error(e);process.exitCode=1})
