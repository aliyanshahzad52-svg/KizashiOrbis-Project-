"""Commons MediaSearch (HTML page, not the rate-limited API) -> candidate photos + contact sheets.

python3 mediasearch.py queries.json workdir          # thumbs + one contact sheet per university
python3 mediasearch.py fetch picks.json workdir out  # download picks at 1800 px wide
"""
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

UA = 'EduVideoTool/1.0 (non-commercial image fetch; low rate) python-urllib'


def get(url, tries=12):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 503):
                time.sleep(30 + 15 * i)
                continue
            raise
        except Exception:
            time.sleep(10)
    raise RuntimeError('gave up ' + url)


def search(q, n=8):
    html = get('https://commons.wikimedia.org/w/index.php?' + urllib.parse.urlencode(
        dict(search=q, title='Special:MediaSearch', type='image'))).decode('utf8', 'ignore')
    urls = []
    for m in re.finditer(r'upload\.wikimedia\.org/wikipedia/commons/([0-9a-f])/([0-9a-f]{2})/([^"?\\]+)', html):
        u = m.groups()
        if u not in urls and re.search(r'\.(jpe?g|JPE?G|png|PNG)$', u[2]):
            urls.append(u)
    return urls[:n]


def thumb(u, w):
    a, ab, name = u
    return f'https://upload.wikimedia.org/wikipedia/commons/thumb/{a}/{ab}/{name}/{w}px-{name}'


if __name__ == '__main__':
    if sys.argv[1] == 'fetch':
        picks = json.load(open(sys.argv[2])); wd = sys.argv[3]; od = sys.argv[4]
        cands = json.load(open(wd + '/ms.json'))
        os.makedirs(od, exist_ok=True)
        for uid, k in picks.items():
            u = cands[uid][k]
            fn = f'{od}/{uid}.jpg'
            if not os.path.exists(fn):
                try:
                    data = get(thumb(u, 1800))
                except Exception:
                    data = get(f'https://upload.wikimedia.org/wikipedia/commons/{u[0]}/{u[1]}/{u[2]}')
                open(fn, 'wb').write(data)
                with open(f'{od}/credits.txt', 'a') as f:
                    f.write(f'{uid}\thttps://commons.wikimedia.org/wiki/File:{u[2]}\n')
                print(uid, flush=True)
                time.sleep(3)
        sys.exit()
    import cv2
    import numpy as np
    qs = json.load(open(sys.argv[1])); wd = sys.argv[2]
    os.makedirs(wd + '/ms', exist_ok=True)
    path = wd + '/ms.json'
    res = json.load(open(path)) if os.path.exists(path) else {}
    for uid, queries in qs.items():
        if uid not in res:
            urls = []
            for q in queries:
                for u in search(q):
                    if u not in urls:
                        urls.append(u)
                time.sleep(3)
            res[uid] = urls[:10]
            json.dump(res, open(path, 'w'), indent=1)
        tiles = []
        for k, u in enumerate(res[uid]):
            fn = f'{wd}/ms/{uid}_{k}.jpg'
            if not os.path.exists(fn):
                try:
                    open(fn, 'wb').write(get(thumb(u, 330)))
                except Exception as e:
                    print('thumb fail', uid, k, e, flush=True)
                    continue
                time.sleep(1.5)
            im = cv2.imread(fn)
            if im is None:
                continue
            im = cv2.resize(im, (300, int(300 * im.shape[0] / im.shape[1])))[:260]
            im = cv2.copyMakeBorder(im, 0, 260 - im.shape[0], 0, 0, cv2.BORDER_CONSTANT)
            cv2.putText(im, str(k), (8, 40), 0, 1.3, (0, 255, 255), 3)
            tiles.append(im)
        while len(tiles) % 5:
            tiles.append(np.zeros((260, 300, 3), np.uint8))
        if tiles:
            sheet = cv2.vconcat([cv2.hconcat(tiles[i:i + 5]) for i in range(0, len(tiles), 5)])
            cv2.imwrite(f'{wd}/sheet_{uid}.jpg', sheet)
        print(uid, len(res[uid]), flush=True)
    print('MSDONE', flush=True)
