# Mix VO + Artlist music + Artlist SFX for "The Map" and master to -14 LUFS. Frames are 25 fps film frames.
import json, subprocess, sys
import os
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
VO = ROOT + '/engine/public/projects/gta-sides/voice.mp3'
MUS = ROOT + '/engine/public/projects/gta-world-model/artlist/AM.wav'
SFX = ROOT + '/engine/public/projects/gta-world-model/sfx/'
OUT = ROOT + '/mm/gta-sides/film/audio/'
words = json.load(open(ROOT + '/engine/public/projects/gta-sides/words.json'))
LEAD, FPS, DUR = 0.16, 25, 365 / 25
on = lambda i: round((words[i]['start'] + LEAD) * FPS) - 1
F = {k: on(i) for k, i in dict(make=3, map=5, sam=7, dario=9, zuck=11, more=12, gpus=16, iff=17, world=24, real=29, side2=30, a=33, wont=36, react=40).items()}
# [frame, file, gain dB, peak offset s (the hit lands on the frame)]
hits = [
  [3, 'whoosh_1', -14, 0.25],
  [F['make'], 'whoosh', -9, 0.3], [F['map'] - 3, 'impact_1', -12, 0.05], [F['map'] + 5, 'impact_2', -14, 0.05],
  [F['sam'] - 3, 'whoosh_2', -10, 0.25], [F['sam'], 'impact', -8, 0.05],
  [F['dario'] - 3, 'whoosh_1', -10, 0.25], [F['dario'], 'impact_1', -8, 0.05],
  [F['zuck'] - 3, 'whoosh', -10, 0.25], [F['zuck'], 'impact_2', -8, 0.05],
  [F['more'] + 1, 'glitch', -9, 0.05],
  [F['gpus'] - 3, 'impact', -12, 0.05], [F['gpus'] + 1, 'impact_1', -13, 0.05], [F['gpus'] + 5, 'impact_2', -13, 0.05], [F['gpus'] + 9, 'impact', -12, 0.05],
  [F['iff'], 'whoosh_2', -9, 0.3], [F['world'], 'whoosh', -8, 0.5],
  [F['real'], 'impact', -5, 0.05],
  [F['side2'] - 6, 'whoosh_1', -8, 0.25], [F['a'], 'whoosh_2', -10, 0.25],
  [F['wont'], 'glitch', -6, 0.05],
  [F['react'], 'impact', -2, 0.05], [F['react'], 'impact_2', -6, 0.05],
  [F['react'] + 23, 'whoosh', -10, 0.2], [F['react'] + 37, 'whoosh_1', -10, 0.2],
]
mstart = 70.0 - F['real'] / FPS          # the track's loud entry (70 s) lands on "real."
silence = (F['wont'] / FPS, F['react'] / FPS)  # music drops out on "won't" and slams back on "react."
inputs = ['-i', VO, '-ss', f'{mstart:.3f}', '-t', f'{DUR:.3f}', '-i', MUS]
for _, f, _, _ in hits: inputs += ['-i', SFX + f + '.wav']
fc = [f'[0:a]adelay={int(LEAD * 1000)}|{int(LEAD * 1000)},aformat=channel_layouts=stereo,volume=0dB[vo]',
      f"[1:a]aformat=channel_layouts=stereo,volume='if(lt(t,{F['real'] / FPS:.3f}),6.3,1)*if(between(t,{silence[0]:.3f},{silence[1]:.3f}),0,1)':eval=frame,volume=-19dB,afade=t=out:st={DUR - 0.4:.2f}:d=0.4[mu]"]
labels = []
for n, (fr, f, g, pk) in enumerate(hits):
    t = max(0.0, fr / FPS - pk)
    fc.append(f'[{n + 2}:a]aformat=channel_layouts=stereo,volume={g}dB,adelay={int(t * 1000)}|{int(t * 1000)}[s{n}]')
    labels.append(f'[s{n}]')
fc.append('[vo][mu]' + ''.join(labels) + f'amix=inputs={len(labels) + 2}:normalize=0:duration=longest,atrim=0:{DUR:.3f}[mix]')
fc.append('[mix]loudnorm=I=-14:TP=-1.5:LRA=11[out]')
cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inputs, '-filter_complex', ';'.join(fc), '-map', '[out]', '-ar', '48000', OUT + 'mix.wav']
subprocess.run(cmd, check=True)
print('mix ok; music from', round(mstart, 2), 's; silence', silence)
