"""Openverse (openly licensed images, commercial use allowed) -> candidates, contact sheets, downloads.

python3 openverse.py search queries.json workdir
python3 openverse.py fetch picks.json workdir outdir      # picks: {uid: index}
"""
import json
import os
import sys
import time
import urllib.parse
import urllib.request

UA = 'EduVideoTool/1.0 (non-commercial image fetch; low rate) python-urllib'
API = 'https://api.openverse.org/v1/images/'


def get(url, tries=8):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 503, 502):
                import re as _re
                m = _re.search(rb'available in (\d+) seconds', e.read() or b'')
                time.sleep((int(m.group(1)) + 3) if m else 30)
                continue
            raise
        except Exception:
            time.sleep(8)
    raise RuntimeError('gave up ' + url)


def search(q, n=8, source=None):
    p = dict(q=q, page_size=n, license_type='commercial', mature='false')
    if source:
        p['source'] = source
    d = json.loads(get(API + '?' + urllib.parse.urlencode(p)))
    return [dict(id=r['id'], title=r['title'], url=r['url'], w=r.get('width') or 0, h=r.get('height') or 0, source=r['source'],
                 license=f"{r['license'].upper()} {r.get('license_version') or ''}".strip(), creator=r.get('creator') or '',
                 landing=r.get('foreign_landing_url') or '') for r in d.get('results', [])]


if __name__ == '__main__':
    cmd, wd = sys.argv[1], sys.argv[3]
    path = wd + '/ov.json'
    if cmd == 'search':
        import cv2
        import numpy as np
        qs = json.load(open(sys.argv[2]))
        os.makedirs(wd + '/ov', exist_ok=True)
        res = json.load(open(path)) if os.path.exists(path) else {}
        for uid, queries in qs.items():
            if uid not in res:
                c = []
                for q in queries:
                    for r in search(q):
                        if r['id'] not in [x['id'] for x in c]:
                            c.append(r)
                    time.sleep(1)
                res[uid] = c[:10]
                json.dump(res, open(path, 'w'), indent=1)
            tiles = []
            for k, r in enumerate(res[uid]):
                fn = f'{wd}/ov/{uid}_{k}.jpg'
                if not os.path.exists(fn):
                    try:
                        open(fn, 'wb').write(get(API + r['id'] + '/thumb/'))
                    except Exception as e:
                        print('thumb fail', uid, k, e, flush=True)
                        continue
                im = cv2.imread(fn)
                if im is None:
                    continue
                im = cv2.resize(im, (300, int(300 * im.shape[0] / im.shape[1])))[:240]
                im = cv2.copyMakeBorder(im, 0, 240 - im.shape[0], 0, 0, cv2.BORDER_CONSTANT)
                cv2.putText(im, f"{k} {r['w']}", (8, 36), 0, 1.0, (0, 255, 255), 3)
                tiles.append(im)
            while len(tiles) % 5:
                tiles.append(np.zeros((240, 300, 3), np.uint8))
            if tiles:
                cv2.imwrite(f'{wd}/ov_{uid}.jpg', cv2.vconcat([cv2.hconcat(tiles[i:i + 5]) for i in range(0, len(tiles), 5)]))
            print(uid, len(res[uid]), flush=True)
        print('OVDONE', flush=True)
    elif cmd == 'fetch':
        picks = json.load(open(sys.argv[2])); od = sys.argv[4]
        res = json.load(open(path))
        os.makedirs(od, exist_ok=True)
        cred = {}
        for uid, k in picks.items():
            r = res[uid][k]
            fn = f'{od}/{uid}.jpg'
            if not os.path.exists(fn):
                open(fn, 'wb').write(get(r['url']))
                print(uid, flush=True)
                time.sleep(2)
            cred[uid] = dict(title=r['title'], creator=r['creator'], license=r['license'], source=r['landing'] or r['url'])
        json.dump(cred, open(od + '/credits.json', 'w'), indent=1, ensure_ascii=False)
        print('FETCHDONE', flush=True)
