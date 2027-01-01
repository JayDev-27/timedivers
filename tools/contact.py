"""Edit the studio sound reel. Times below refer to Mechanics.wav.
Use the same audio dependencies as tools/room-tone.py."""
from pathlib import Path
import sys
import subprocess

from imageio_ffmpeg import get_ffmpeg_exe
import numpy as np
import soundfile as sf
from scipy.signal import butter, resample_poly, sosfilt

folder = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('output/audio/originals')
recording, sr = sf.read(folder / 'Mechanics.wav')
rate = 32000
bank = np.zeros((rate * 10, 2), dtype=float)


def place(at, start, end, db, speed=1, high=85, low=13100, fade=.034, attack=.004, reverse=False):
    y = recording[round(start*sr):round(end*sr)]
    if reverse:
        y = y[::-1]
    y = sosfilt(butter(3, [high, low], btype='bandpass', fs=sr, output='sos'), y, axis=0)
    x = resample_poly(y, rate, round(sr * speed), axis=0)
    t = np.arange(len(x)) / rate
    x *= (np.clip(t/attack, 0, 1) * np.clip(t[::-1]/fade, 0, 1))[:,None]
    # Normalise the loudest 60 ms, so a shorter tail doesn't change attack.
    n = int(.06 * rate)
    avg = np.convolve(np.mean(x**2, axis=1), np.ones(n) / n, mode='valid')
    x *= min(.719/np.max(abs(x)), 10**(db/20) / np.sqrt(np.max(avg)))
    k = round(rate * at)
    bank[k:k+len(x)] += x
    return round(k/rate + len(x)/rate,3)


# One second cells. Double shutter travel, then the advance lever.
place(.021, 1.733, 2.316, -16.3, 1.166, 106, 12860, .114)
place(.029, 9.976, 10.281, -21.6, 1.165)
place(.382, 7.982, 8.328, -26.6, .985)
place(1.026, 11.98, 12.528, -20.6)
place(1.052, 23.167, 23.599, -26.7, .841)

# Two different paper movements, using the softer rustle from the sleeve.
place(2.011, 29.782, 30.56, -22.9, 1.677, 262, 12760, .091)
place(2.064, 29.011, 29.63, -27, 2.12, 373, 10400, .043)
place(3.011, 33.343, 34.091, -22.6, 1.875, 296, 12360, .057, reverse=True)
place(3.014, 28.932, 29.83, -26.8, 1.738, 245, 10200, .085)
place(4.01, 22.546, 23.053, -21.3, .871, 82)
place(4.228, 23.178, 23.622, -23.4, .703)
place(4.018, 29.223, 30.643, -23.8, 1.561, 160)

# Sleeve, the intake of air just before the hands close, then the submerged
# tail on the far side of the photograph. The clap has its own live trigger.
place(5.017, 32.861, 34.069, -28.1, 1.655, 239)
place(5.071, 37.781, 38.316, -24.1, .742, 67, 7880, .019)
place(6.027, 41.831, 45.154, -19.8, 1.179, 35, 11847, .37, .036)
place(6.015, 35.984, 36.477, -26.2, .688, 72, 4426, .281, .025, True)
place(6.121, 8.003, 8.334, -30.3, .781, 209, 6420, .129)
assert np.max(abs(bank)) <= .999
master = folder / 'Contact.wav'
sf.write(master, bank, rate)
target = 'assets/audio/contact.mp3'
subprocess.run([get_ffmpeg_exe(), '-v', 'error', '-y', '-i', str(master), '-map_metadata', '-1',
                '-codec:a', 'libmp3lame', '-q:a', '1', target], check=True)
d, r = sf.read(target)
assert len(d)==len(bank) and rate==r
print('10 s of effects. Decoded peak', round(np.max(abs(d)),3))
