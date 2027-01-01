const key='egret-preferences-1'
const defaults={render:2,sensitivity:100,gain:76,ambience:68,steps:79,dialogue:100,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,
 tips:true,invert:false,stats:false,subtitles:1,reticle:true,download:false}
export const prefs={...defaults}
try{
 const stored=JSON.parse(localStorage.getItem(key))
 for(let name in prefs){
   if(typeof stored?.[name]===typeof defaults[name])prefs[name]=stored[name]
 }
}catch{ /* Session settings still work with storage disabled. */ }
export function updatePrefs(name,value){
 if(name==='reset')Object.assign(prefs,defaults)
 else if(Object.hasOwn(prefs,name))prefs[name]=value
 try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}
}
export const profileNames=['Performance','Balanced','High','Ultra']
export function scaleForScreen(){
 const i=Math.max(0,Math.min(3,Math.round(prefs.render)))
 const px=[1070000,1810000,3250000,5620000][i]
 return Math.max(.34,Math.min(devicePixelRatio*[.84,1,1,1.18][i],[.98,1.23,1.5,2][i],Math.sqrt(px/Math.max(1,innerWidth*innerHeight))))
}
