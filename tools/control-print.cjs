// Six street cameras × four weather/light states. Contact sheets for the
// secondary wall displays. The console on the desk opens real-time feeds.
const run=require('./chrome.cjs'),sharp=require('sharp'),fs=require('node:fs')
process.env.W='720';process.env.H='406';process.env.PARAM='?monitor=1&first'
run(async ({p,wait,assert})=>{
 await p.addStyleTag({content:'#watch,#toast,#navigator{display:none!important}'})
 const frames=[]
 for(const [j,period] of [0,3,2,4].entries()){
  for(let index=0;index<6;index++){
   await p.evaluate(async([index,period])=>{
    game.light(period);game.watch.select(index)
    for(let j=0;j<5;j++)await new Promise(r=>requestAnimationFrame(r))
   },[index,period])
   await wait(289)
   const source=await p.screenshot({type:'jpeg',quality:94,timeout:40000})
   const input=await sharp(source).resize(384,216).toBuffer()
   frames.push({input,left:(j*6+index)%4*384,top:Math.floor((j*6+index)/4)*216})
   console.log('Channel',index+1,'period',period)
  }
 }
 assert.equal(frames.length,24)
 await sharp({create:{width:1536,height:1296,channels:3,background:'#111d25'}}).composite(frames)
  .jpeg({quality:91}).toFile('assets/runtime/precinct.jpg')
}).catch(e=>{console.error(e);process.exit(1)})
