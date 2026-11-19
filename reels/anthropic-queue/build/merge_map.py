import json, os
f1 = json.load(open(r'reels/dario-trillion/build/media_files.json'))
lib = json.load(open('media_files_lib.json'))
m = {}
for k in ['f862f338-9642-4d3d-a4d6-6c674c01ef5e', '01096f97-82c6-42f7-94af-e9fa48583999', '03967af9-ea6e-4d65-b754-24f5e74aab31',
          '3cbbc7ec-74f4-418c-9a41-55057c602829', 'bd349145-8563-4c16-882f-94f7e7747b20', 'f4c86a71-afea-452d-b6b4-a3d07fa82770',
          '6930698c-c5a4-4513-9f04-ddd68356287b']:
    m[k] = f1[k]
G = 'reels/anthropic-queue/'
local = {'b6e80389-9650-4987-b753-038d1ead641e': G + 'vo/voice.wav', '1863d103-fee5-439e-a083-674ec0eeccfb': G + 'music/god_particle.mp3',
         'a6e4fd8f-d928-4560-9412-1725cb0422cf': G + 'footage/mk_ticker.mp4',
         'bccd65bf-eb4a-4dcc-ad1b-6d625d5234d9': G + 'gfx/src/Google_2015_logo.svg', 'b169366a-050b-464e-b367-8b914749b5a4': G + 'gfx/src/Nvidia_logo.svg',
         '93b238f4-be90-48a8-9da2-dac72541f3fd': G + 'gfx/src/Microsoft_logo_(2012).svg', '4fd0541c-a25d-475a-893c-faea7d428bc0': G + 'gfx/src/AMD_Logo.svg',
         'f696b91e-f7d2-4a64-bbc4-211c36496dca': G + 'gfx/src/Broadcom_logo_(2016-present).svg', 'e601796a-5e75-41ea-bdc1-17d9cf613daf': G + 'gfx/src/Micron_Technology_logo_2024.svg',
         'b76b6aaa-1f64-4147-9eaf-96cf20e5a022': G + 'gfx/src/TSMC_wordmark.svg', 'e4d62508-1bf4-4772-b1f5-a1dc16d6340f': G + 'gfx/src/Amazon_logo.svg'}
for k, p in local.items(): m[k] = {'filename': os.path.basename(p), 'originalLinked': True, 'localPath': p, 'proxyDownloadUrl': None}
for k, v in lib.items():
    v = dict(v)
    if v.get('proxyDownloadUrl'): v['proxyDownloadUrl'] = v['proxyDownloadUrl'].strip()
    if not (v.get('localPath') and os.path.exists(v['localPath'])): v['localPath'] = None
    m[k] = v
json.dump(m, open('media_files.json', 'w'), indent=1)
need = [(k, v['proxyDownloadUrl']) for k, v in m.items() if not v.get('localPath') and v.get('proxyDownloadUrl')]
open('proxies.txt', 'w', newline='\n').write(''.join(f'{k} {u}\n' for k, u in need))
print(len(m), 'entries;', len(need), 'proxy-only to download')
