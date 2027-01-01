"""Remaster the licensed multitrack footstep and palm recordings for Web Audio.

Usage: python3 tools/foley.py PATH_TO_LOCAL_RECORDINGS
The inputs are named by Freesound ID (see assets/audio/credits.json).
Requires Python, scipy, soundfile and numpy. No network access.
"""
import sys
from pathlib import Path
from functools import lru_cache
import math
import numpy as np
from scipy import signal as dsp
import soundfile as sf

src = Path(sys.argv[1])
dest = Path(__file__).resolve().parents[1] / 'assets' / 'audio'
dest.mkdir(parents=True, exist_ok=True)
sr = 24000
width = 12000  # Half-second cells include the early reflections.
bank = []
times = {
    851919: [.145, .803, 2.095, 2.744, 3.367, 3.986, 4.595, 5.218, 5.837, 6.48],
    580433: [2.529, 3.113, 3.657, 4.774, 5.323, 5.897, 7.029, 7.648, 8.146, 8.695, 10.471, 11.01, 11.614],
    740419: [.045, .64, 1.225, 1.8, 2.35],
    485421: [.07, .9, 1.725, 2.585, 3.37, 4.125, 4.95, 5.75, 7.21],
    664157: [.305, 1.075, 1.735, 2.455, 3.195, 3.865, 4.54, 5.245, 6., 6.775],
    740144: [.705, 1.23, 1.74, 2.215],
    442826: [.172, 1.157],
    834029: [.05, .62, 1.13, 1.635, 2.215, 2.72, 3.29, 3.785, 4.44, 5.01],
    698697: [.01, 1.517, 3.023, 4.545, 6.036, 7.498, 9.02],
    329606: [.254, .928, 1.417, 2.145, 2.913, 3.746, 4.869, 5.722, 6.495, 7.373],
    771247: [.645, 1.88, 7.49, 15.66],
    412065: [1.98]
}

@lru_cache(None)
def track(number):
    data, rate = sf.read(src / (str(number) + '.mp3'), always_2d=True)
    return dsp.resample_poly(data.mean(axis=1), sr, rate)

def sound(n, i, db=0, hi=55, lo=10300, shift=0, rate=1., decay=.33):
    audio = track(n)
    t = times[n][i % len(times[n])]
    # Preserve the shuffle preceding contact. Center the attack by the
    # maximum short-term energy and fade both boundaries into digital zero.
    seconds = np.arange(width) / sr - shift
    position = sr * (t + (seconds - .051) * rate)
    j, k = max(0,int(np.floor(position[0]))), min(len(audio),int(position[-1])+2)
    x = np.interp(position, np.arange(j,k), audio[j:k], left=0, right=0)
    y = dsp.sosfilt(dsp.butter(3, [hi,lo], btype='bandpass', fs=sr, output='sos'), x)
    y *= np.minimum(1,np.maximum(0,seconds/.014))**2
    y *= np.clip((decay-seconds)/(.49*decay),0,1)**1.76
    return y * (10 ** (db / 20)) / (np.linalg.norm(y)+1e-9)

def take(x,level=-19.2):
    x *= 10 ** (level / 20) * math.sqrt(.13*sr) / np.linalg.norm(x)
    # A soft knee catches sharp leather and metal transients.
    x = .92*np.tanh(x/.92)
    x[0] = x[-1] = 0
    bank.append(x)

for i in range(8):
    # 00 street. Heel, rubber sole, fine aggregate.
    take(sound(740419,i+1,0,59,5231,-.003,rate=.945+.02*(i%5),decay=.401)
         +sound(580433,i,-10.3,115,3770,.008,rate=.912,decay=.281)
         +sound(851919,i,-11.8,240,4216,.026,rate=1.07,decay=.221),-20.3)
for i in range(8):
    # 08 wood. Low board knock and the weight transferring to the toe.
    take(sound(485421,i,0,76,5987,rate=.92,decay=.303)
         +sound(664157,i,-6.3,81,2507,.043,1.13,decay=.232)
         +sound(580433,i+3,-12,470,7450,.027,decay=.197))
for i in range(8):
    # 16 hard tile / polished interior floor.
    take(sound(580433,i+4,-3.6,121,5270,rate=1.045,decay=.279)
         +sound(740419,i,0,62,3326,-.004,.954,decay=.36)
         +sound(834029,i,-10.6,630,8907,.007,1.389,decay=.102))
for i in range(8):
    # 24 grass. Stalks brushing back after the foot lifts.
    take(sound(740144,i,0,80,9100,rate=.974,decay=.291)
         +sound(442826,i//2,-15.,536,6255,.013,.93,decay=.178)
         +sound(851919,i,-8.4,135,3780,.029,.997,decay=.165),-21)
for i in range(8):
    # 32 steel.
    take(sound(834029,i,0,108,6842,rate=.879,decay=.272)
         +sound(698697,i,-4.2,62,1674,.032,.906,decay=.436)
         +sound(580433,i+1,-7.5,166,9241,.011,decay=.246))
for i in range(8):
    # 40 carpet.
    take(sound(664157,i+2,0,54,2387,-.003,1.024,decay=.3)
         +sound(740419,i+1,-7,88,3300,.003,decay=.221),-21)
for i in range(8):
    # 48 water. The ice-cold splash is a separate layer over the real ground.
    take(sound(329606,i,-1,314,8971,.012,.986,decay=.305),-20)
for i in range(8):
    # 56 sprint. Short, forward-weighted contact and a more forceful rebound.
    take(sound(851919,i,-3.7,95,3992,rate=1.16,decay=.226)
         +sound(580433,i,-7.9,104,5216,.015,1.12,decay=.243)
         +sound(740419,i,0,58,2010,-.005,1.059,decay=.222),-18.8)

for i in range(3):
    # 64 palms. The higher transient is aligned with the animation marker.
    take(sound(771247,i,0,78,10503,rate=.965,decay=.383)
         +sound(412065,0,-2.71,198,8456,.003,.853+.052*i,decay=.264)
         +sound(771247,2,-4.1,80,989,.005,.65,decay=.305),-15)

sf.write(dest/'footwork.wav', np.concatenate(bank), sr, subtype='PCM_16')
print(len(bank), 'mono cells at', sr, 'Hz')
