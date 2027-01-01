// The case rules and a small proof are committed to localStorage together.
// Keep full resolution prints in IndexedDB so a larger screen never crowds
// out story progress. The proof is always usable after an interrupted write.
const originals=new Map()
let opened
function cabinet(){
 if(!opened)opened=new Promise((resolve,reject)=>{
    const request=indexedDB.open('egret-case-negatives',1)
    request.onupgradeneeded=()=>request.result.createObjectStore('emulsions')
    request.onerror=()=>reject(request.error)
    request.onsuccess=()=>resolve(request.result)
 })
 return opened
}
async function act(method,id,item){
 const db=await cabinet()
 return new Promise((resolve,reject)=>{
  const tr=db.transaction('emulsions',method==='get'?'readonly':'readwrite')
  const table=tr.objectStore('emulsions')
  const req=method==='put'?table.put(item,id):table[method](id)
  tr.oncomplete=()=>resolve(req.result)
  tr.onerror=tr.onabort=()=>reject(tr.error)
 })
}
const losses=new Set()
export async function keep(id,proof,src){
 const item={token:proof.token,src}
 originals.set(id,item)
 try{await act('put',id,item);losses.delete(id)}
 catch{losses.add(id)}
}
export async function restoreOriginals(states){
 const promises=[]
 for(const state of states){
  for(const [id,proof]of Object.entries(state.photos)){
    if(!proof.token||originals.has(id))continue
    promises.push(act('get',id).then(item=>{
      if(item?.token!==proof.token||originals.has(id)||!item.src?.startsWith('data:image/jpeg;base64,'))return
      originals.set(id,item)
    }).catch(()=>{}))
  }
 }
 await Promise.all(promises)
}
export function forget(state){
 for(const id of Object.keys(state.photos)){
   originals.delete(id);losses.delete(id);act('delete',id).catch(()=>{})
 }
}
export function emulsion(id,p){
 const stored=originals.get(id)
 return p.token&&stored?.token===p.token?stored.src:p.image
}
export function slimProof(canvas,token,settings){
 const scale=Math.min(1,628/canvas.width,518/canvas.height,Math.sqrt(234000/(canvas.width*canvas.height)))
 const print=document.createElement('canvas')
 print.width=Math.max(1,Math.round(scale*canvas.width))
 print.height=Math.max(1,Math.round(scale*canvas.height))
 const g=print.getContext('2d')
 g.imageSmoothingQuality='high'
 g.drawImage(canvas,0,0,print.width,print.height)
 let q=.86,image
 do{image=print.toDataURL('image/jpeg',q);q-=.064}while(image.length>118000&&q>.26)
 return {image,settings,token,width:canvas.width,height:canvas.height}
}

