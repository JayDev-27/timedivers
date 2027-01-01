// Only the loopback preview annotates the catalog with local files. A static
// clone keeps all its frames, slides and actors inside the game directory.
const available=new Map(),chunks=new Map()
export const modelChunks=file=>chunks.get(file)
export async function openLibrary(){
 const params=new URLSearchParams(location.search)
 const catalog=await fetch('./assets/library.json').then(r=>r.json()).catch(()=>null)
 for(const [file,pack] of Object.entries(catalog?.chunks||{}))chunks.set(file,pack)
 if(params.has('portable')||!catalog?.sources)return
 const keys=params.has('local')?Object.keys(catalog.sources):catalog.available||[]
 for(const k of keys)available.set(k,catalog.sources[k])
}
export const localFile=key=>available.get(key)
export const districtPrint=id=>'./assets/interface/ward/'+id+'.jpg'
export const plate=(key,id)=>localFile(key)||districtPrint(id)
const district=['L22','L02','L23','L04','L08','L06','L17','L12','L10']
const captions=['The wind at Basin Steps','Salt Arcade','On the letter route','Eight Basket Market','Ridge Steps','Saturday practice','Old Platform','Over Needle Bridge','West Ferry']
export function districtBook(){
 return district.map((id,i)=>({id,src:districtPrint(id),name:captions[i],location:'Egret Ward  /  '+id}))
}
