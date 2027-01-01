// Physical interface sounds only. No soundtrack. Browser output starts on a user gesture.
let context,noise,master,environment,mute=false,level=.76,outside=.68
export function mixLevel(gain,ambience){
 level=Math.max(0,Math.min(1,gain));outside=Math.max(0,Math.min(1,ambience))
 if(context){
  master.gain.setTargetAtTime(mute?0:level,context.currentTime,.042)
  environment.gain.setTargetAtTime(outside,context.currentTime,.051)
 }
}
export function duck(low){
 mute=low
 if(master)master.gain.setTargetAtTime(mute?.037:level,context.currentTime,.095)
}
export function sound(kind){
 if(window.quiet||!window.AudioContext)return
 if(!context){
  if(!navigator.userActivation?.hasBeenActive)return
  context=new AudioContext()
  master=context.createGain();master.gain.value=mute?0:level;master.connect(context.destination)
  environment=context.createGain();environment.gain.value=outside;environment.connect(master)
  noise=context.createBuffer(1,context.sampleRate,context.sampleRate)
  let a=noise.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 }
 if(context.state==='suspended')context.resume().catch(()=>{})
 const pulse=(delay,end,freq,gain,q=.55)=>{
  const node=context.createBufferSource(),filter=context.createBiquadFilter(),amp=context.createGain(),start=context.currentTime+delay
  node.buffer=noise;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=q
  amp.gain.setValueAtTime(.0001,start);amp.gain.exponentialRampToValueAtTime(gain,start+.003)
  amp.gain.exponentialRampToValueAtTime(.0001,start+end)
  node.connect(filter);filter.connect(amp);amp.connect(master);node.start(start,Math.random()*.15,end+.01)
 }
 if(kind==='load'){pulse(0,.652,116,.211,.49);pulse(.037,.838,874,.093,28);pulse(.089,.399,2381,.092,19)}
 if(kind==='seat'){pulse(0,.214,340,.104);pulse(.122,.248,688,.052,5.76)}
 if(kind==='water'){pulse(0,.096,1128,.138,3.28);for(let j=0;j<6;j++)pulse(.036+j*.117,.35,1542+j*181,.041)}
 if(kind==='cup'){pulse(0,.158,1234,.19,9);pulse(.079,.328,2789,.209,24)}
 if(kind==='air'){pulse(0,.836,2775,.082);pulse(.412,.433,733,.19);pulse(.658,.183,158,.321)}
 if(kind==='request'){pulse(0,.53,1512,.12,56);pulse(.1,.652,1512,.07,43)}
 if(kind==='can'){pulse(0,.056,5002,.107);pulse(.061,.171,1163,.234,2.35);pulse(.081,.84,5426,.089)}
 if(kind==='bounce'){pulse(0,.123,136,.407,2.87);pulse(.002,.086,483,.184,2.4);pulse(.026,.193,244,.138)}
 if(kind==='thud'){pulse(0,.172,197,.381,1.31);pulse(.006,.178,1167,.072)}
 if(kind==='rim'){pulse(0,.13,859,.166,8.7);pulse(.02,.227,1791,.126,12.7)}
 if(kind==='net'){pulse(0,.23,3081,.137);pulse(.079,.229,1076,.095)}
 if(kind==='throw')pulse(0,.15,423,.156)
 if(kind==='mount'){pulse(0,.12,576,.096,1.3);pulse(.071,.143,2116,.113,1.7)}
 if(kind==='pedal'){pulse(0,.068,330,.053);pulse(.01,.095,852,.016)}
 if(kind==='coast'){pulse(0,.032,2299,.062,2.61);pulse(.029,.041,2652,.044,2.1)}
 if(kind==='moped'){pulse(0,.257,473,.181,7);pulse(.004,.32,578,.144,8);pulse(.013,.26,962,.092,13)}
 if(kind==='horn'){pulse(0,.846,312,.294,28);pulse(.026,.716,589,.154,30);pulse(.068,.959,169,.249,26)}
 if(kind==='launch'){pulse(0,.253,371,.263);pulse(.12,.424,185,.273)}
 if(kind==='bell'){
  for(let delay of [0,.133]){
   pulse(delay,.054,3322,.095)
   for(let [hz,a]of [[2126,.042],[3249,.021],[4783,.0093]]){
    const osc=context.createOscillator(),gain=context.createGain(),t=context.currentTime+delay
    osc.frequency.value=hz+delay*22
    gain.gain.setValueAtTime(a,t);gain.gain.exponentialRampToValueAtTime(.00001,t+.917)
    osc.connect(gain);gain.connect(master);osc.start(t);osc.stop(t+.925)
   }
  }
 }
 if(kind==='shutter'){pulse(0,.045,2988,.22);pulse(.017,.074,944,.34);pulse(.116,.051,1741,.32);pulse(.127,.104,382,.17);pulse(.184,.357,2605,.029,2.5)}
 if(kind==='rattle'){
  for(let d of [0,.28,.49]){
   pulse(d,.148,1693,.142)
   pulse(.028+d,.28,2761,.061,6.7)
   pulse(.093+d,.147,701,.084)
  }
 }
 if(kind==='clap'){pulse(0,.082,1392,.69);pulse(.001,.16,372,.66,1.8);pulse(.006,.238,3386,.38);pulse(.098,.317,2387,.129)}
 if(kind==='negative'){pulse(.041,.373,1943,.079);pulse(.12,.82,496,.147,.41)}
 if(kind==='rise'){for(let j=0;j<16;j++)pulse(j*.121,.436,133+j*j*8,.009+.153*(j/16)**2,.74)}
 if(kind==='dive'){pulse(0,.79,356,.13);pulse(.024,.637,2885,.044);pulse(.24,.669,195,.21);pulse(.37,.321,922,.055)}
 if(kind==='page')pulse(0,.151,1821,.042)
 if(kind==='deny')pulse(0,.236,229,.32)
 if(kind==='foot'){pulse(0,.16,268,.1);pulse(.023,.154,1481,.016)}
}

// Filtered noise and an irregular attack on individual drops. No audio files.
let rainfall,roof=false
export function weatherSound(wet,indoors){
 if(!wet||window.quiet){
  if(rainfall){rainfall.gain.gain.setTargetAtTime(.0001,context.currentTime,.117);rainfall.source.stop(context.currentTime+.55);rainfall=null}
  return
 }
 if(!context){
  if(!navigator.userActivation?.hasBeenActive)return
  sound('page')
 }
 if(!context)return
 if(!rainfall){
  const source=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain()
  source.buffer=noise;source.loop=true;filter.type='lowpass';filter.Q.value=.26
  source.connect(filter);filter.connect(gain);gain.connect(environment)
  gain.gain.value=0;filter.frequency.value=3812
  source.start();rainfall={source,gain,filter};roof=!indoors
 }
 if(roof!==indoors){
  roof=indoors
  rainfall.gain.gain.setTargetAtTime(indoors?.036:.046,context.currentTime,.341)
  rainfall.filter.frequency.setTargetAtTime(indoors?722:5350,context.currentTime,.373)
 }
}
let motor
export function motorSound(speed,on){
 if(!on||window.quiet){
  if(motor){motor.gain.gain.setTargetAtTime(.0001,context.currentTime,.079);motor.source.stop(context.currentTime+.462);motor=null}
  return
 }
 if(!context)sound('launch')
 if(!context)return
 if(!motor){
  const source=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain()
  source.buffer=noise;source.loop=true;filter.type='lowpass';filter.Q.value=1.248
  source.connect(filter);filter.connect(gain);gain.connect(environment)
  gain.gain.value=0;source.start();motor={source,gain,filter}
 }
 const rate=Math.min(1,speed/11)
 motor.gain.gain.setTargetAtTime(.032+.052*rate,context.currentTime,.119)
 motor.filter.frequency.setTargetAtTime(156+456*rate,context.currentTime,.137)
 motor.source.playbackRate.value=.52+rate*.61
}
