"""Crossfade the local stereo originals into five independently moving loops.
Pass a path to the original sound directory when rebuilding the audio assets."""
from pathlib import Path
import sys
import numpy as np
from scipy.signal import butter,sosfilt,resample_poly
import soundfile as sf
from imageio_ffmpeg import get_ffmpeg_exe
import subprocess

path=Path(sys.argv[1]) if len(sys.argv)>1 else Path('output/audio/originals')
dest=Path('assets/audio')
dest.mkdir(parents=True,exist_ok=True)
rate=32000

def segment(take,a,b,level,low=71,high=14800,speed=1):
    samples,sr=sf.read(path/(take+'.wav'))
    x=samples[int(sr*a):int(sr*b)]
    x=sosfilt(butter(2,[low,high],btype='bandpass',fs=sr,output='sos'),x,axis=0)
    x=resample_poly(x,rate,round(sr*speed),axis=0)
    return x*(10**(level/20)/np.mean(x**2)**.5)

def loop(label,t,x,b=None,fade=2):
    n=int(rate*fade)
    k=round(t*rate)
    # The beginning continues the outgoing source at the cut. Equal power
    # fades exchange two independent parts of the same recording.
    def seam(track):
        assert len(track)>=n+k, (label,len(track),n+k)
        a=track[:k].copy()
        f=np.linspace(0,np.pi*.5,n).reshape(-1,1)
        a[:n]=track[k:k+n]*np.cos(f)+track[:n]*np.sin(f)
        return a
    y=seam(x)
    if b is not None:y+=seam(b)
    y*=min(.87/np.max(np.abs(y)),1.)
    wav=path/(label+'-loop.wav')
    sf.write(wav,y,rate)
    mp3=dest/(label+'.mp3')
    subprocess.run([get_ffmpeg_exe(),'-v','error','-y','-i',str(wav),'-map_metadata','-1','-codec:a','libmp3lame','-q:a','2',str(mp3)],check=True)
    d,r=sf.read(mp3)
    assert len(d)==k and r==rate
    peak=np.max(np.abs(d))
    rms=20*np.log10(np.mean(d*d)**.5)
    seam=np.max(np.abs(d[0]-d[-1]))
    print(label,t,len(y),round(peak,3),round(rms,1),round(seam,4))
    sf.write(path/(label+'-join.wav'),np.vstack((d[-rate*2:],d[:rate*2])),rate)
loop('rain',18.34,segment('Tide',.68,22.8,-21,109,13700,.983),fade=3)
loop('pier',14.31,segment('District',26.65,43.82,-22,78,10939,.921),segment('Tide',23.68,45.77,-29,114,5581,.741),fade=2.62)
loop('courtyard',17.72,segment('District',44.38,65.74,-22,138,11730),fade=3)
loop('night',17.08,segment('District',66.27,86.83,-23,87,6748,.892),fade=2.71)
loop('street',16.62,segment('District',1.23,21.82,-22,77,4943,1.028),fade=2.86)
