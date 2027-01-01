"""Master locally approved takes, indexed by exact script and speaker.

Usage: node tools/voice-sheet.mjs /path/to/sheet.json
       python3 tools/mix-lines.py /path/to/sheet.json /path/to/wavs
Each source filename is <key>.wav. The preview never needs a synthesis
service, celebrity sample, API key or permission to use the microphone.
Dependencies: scipy, numpy, soundfile, pyloudnorm and imageio-ffmpeg.
"""
import json
import re
import sys
import hashlib
import subprocess
from pathlib import Path

import imageio_ffmpeg
import numpy as np
import pyloudnorm
import soundfile as sf
from scipy import signal

root = Path(__file__).resolve().parents[1]
local = root / 'references' / '13_performances'
local.mkdir(parents=True, exist_ok=True)
sheet, directory = map(Path, sys.argv[1:3])
takes = []
cache = local / 'dialogue.json'
by_key = {c['key']:c for c in json.loads(cache.read_text())['clips']} if cache.exists() else {}
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()

def master(path):
    x, rate = sf.read(path, always_2d=True)
    x = np.mean(x, axis=1)
    assert len(x) > .42*rate and np.max(np.abs(x))>.025, path
    # Rumble and excessive pauses can mask the first consonant of the
    # next shot. Retain breathing room for sibilants and the closing plosive.
    x = signal.sosfilt(signal.butter(2, 68, btype='highpass', fs=rate, output='sos'), x)
    voice = np.where(np.abs(x) > .006)[0]
    x = x[max(0,voice[0]-int(.043*rate)):voice[-1]+int(.137*rate)]
    n = int(.0025*rate)
    x[:n] *= np.linspace(0,1,n)
    x[-n*6:] *= np.linspace(1,0,n*6)
    x = np.pad(x,[int(.018*rate),int(.049*rate)])
    meter = pyloudnorm.Meter(rate)
    x *= 10**((-17.5-meter.integrated_loudness(x))/20)
    # Gentle soft ceiling around breaths and emphatic phrases.
    knee = np.maximum(0.,np.abs(x)-.586)
    x = np.sign(x) * (np.minimum(np.abs(x),.586)+.279*np.tanh(knee/.279))
    return x, rate, meter.integrated_loudness(x)

for cue in json.loads(sheet.read_text()):
    key = cue['key']
    assert re.fullmatch('[A-Za-z0-9_-]+', key) and cue['speaker'] in ['lu','cheng','qiao']
    source = directory / (key+'.wav')
    revision = hashlib.sha256(source.read_bytes()+b'mix-1').hexdigest()[:12]
    name = key+'-'+revision+'.mp3'
    dest = local/name
    if dest.is_file() and by_key.get(key,{}).get('file') == name:
        stored = by_key[key]
        if stored['text']!=cue['text'] or stored['speaker']!=cue['speaker']:
            raise ValueError('Script changed. Record a new take for '+key)
        takes.append(stored)
        continue
    x, rate, level = master(source)
    subprocess.run([ffmpeg,'-v','error','-y','-f','f32le','-ar',str(rate),'-ac','1','-i','pipe:',
                    '-map_metadata','-1','-c:a','libmp3lame','-q:a','1',str(dest)],
                   check=True,input=x.astype('<f4').tobytes())
    audio, sr = sf.read(dest)
    assert abs(len(x)/rate-len(audio)/sr)<.085 and np.max(np.abs(audio))<1.035, name
    takes.append(dict(key=key, text=cue['text'], speaker=cue['speaker'], file=name,
                      seconds=round(len(audio)/sr,4), LUFS=round(level,2)))
manifest = dict(version=1, clips=takes)
temp = cache.with_suffix('.new')
temp.write_text(json.dumps(manifest,ensure_ascii=False,indent=1)+'\n',encoding='utf-8')
temp.replace(cache)
print(len(takes),'takes.',round(sum(row['seconds'] for row in takes),2),'s',flush=True)
