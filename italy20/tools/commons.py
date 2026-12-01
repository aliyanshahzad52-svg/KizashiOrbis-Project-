"""Low-rate Wikimedia Commons helper (search + download) with polite back-off.

python3 commons.py search unis.json cand.json      # candidate photos per university
python3 commons.py fetch  picks.json outdir 1920   # download chosen files at a given width
"""
import json
import sys
import time
import urllib.parse
import urllib.request

UA = 'EduVideoTool/1.0 (non-commercial image fetch; low rate) python-urllib'
API = 'https://commons.wikimedia.org/w/api.php'


def get(url, tries=40):
    time.sleep(1)
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 503):
                time.sleep(90)
                continue
            raise
        except Exception:
            time.sleep(10)
    raise RuntimeError('gave up: ' + url)


def api(**p):
    p.update(format='json', formatversion=2)
    return json.loads(get(API + '?' + urllib.parse.urlencode(p)))


def to_upload(u):
    return u.replace('://thumb.wikimedia.org/', '://upload.wikimedia.org/')


def search(q, n=8, width=500):
    d = api(action='query', generator='search', gsrsearch=q + ' filetype:bitmap', gsrnamespace=6, gsrlimit=n,
            prop='imageinfo', iiprop='url|size|mime|extmetadata', iiurlwidth=width,
            iiextmetadatafilter='Artist|LicenseShortName')
    out = []
    for p in d.get('query', {}).get('pages', []):
        ii = p['imageinfo'][0]
        md = ii.get('extmetadata', {})
        out.append(dict(title=p['title'], w=ii['width'], h=ii['height'], thumb=to_upload(ii['thumburl']), url=to_upload(ii['url']),
                        license=md.get('LicenseShortName', {}).get('value', ''), artist=md.get('Artist', {}).get('value', '')))
    return out


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'search':
        unis = json.load(open(sys.argv[2]))
        res = {}
        try:
            res = json.load(open(sys.argv[3]))
        except Exception:
            pass
        for u in unis:
            if u['id'] in res:
                continue
            cands = []
            for q in u['q']:
                for c in search(q):
                    if c['title'] not in [x['title'] for x in cands]:
                        cands.append(c)
                time.sleep(5)
            res[u['id']] = cands
            json.dump(res, open(sys.argv[3], 'w'), indent=1)
            print(u['id'], len(cands), flush=True)
    elif cmd == 'thumbs':
        import os
        res = json.load(open(sys.argv[2])); od = sys.argv[3]
        os.makedirs(od, exist_ok=True)
        for uid, cands in res.items():
            for k, c in enumerate(cands[:8]):
                fn = f'{od}/{uid}_{k:02d}.jpg'
                if os.path.exists(fn):
                    continue
                open(fn, 'wb').write(get(c['thumb']))
                time.sleep(5)
            print(uid, flush=True)
    elif cmd == 'fetch':
        import os
        picks = json.load(open(sys.argv[2])); od = sys.argv[3]; w = int(sys.argv[4])
        os.makedirs(od, exist_ok=True)
        for uid, title in picks.items():
            fn = f'{od}/{uid}.jpg'
            if os.path.exists(fn):
                continue
            d = api(action='query', titles=title, prop='imageinfo', iiprop='url|extmetadata', iiurlwidth=w,
                    iiextmetadatafilter='Artist|LicenseShortName')
            ii = d['query']['pages'][0]['imageinfo'][0]
            open(fn, 'wb').write(get(to_upload(ii.get('thumburl', ii['url']))))
            md = ii.get('extmetadata', {})
            with open(f'{od}/credits.txt', 'a') as f:
                f.write(f"{uid}\t{title}\t{md.get('LicenseShortName', {}).get('value', '')}\t{md.get('Artist', {}).get('value', '')}\n")
            print(uid, flush=True)
            time.sleep(3)


def fetch_from_cands(cand_path, picks_path, od, width=1800):
    """Download picked candidates via their thumbnail URL rescaled to `width` (one request per photo)."""
    import os
    import re
    cands = json.load(open(cand_path)); picks = json.load(open(picks_path))
    os.makedirs(od, exist_ok=True)
    for uid, title in picks.items():
        fn = f'{od}/{uid}.jpg'
        if os.path.exists(fn):
            continue
        c = next(x for x in cands[uid] if x['title'] == title)
        u = c['url'] if c['w'] <= width else re.sub(r'/\d+px-', f'/{width}px-', c['thumb'])
        open(fn, 'wb').write(get(u))
        with open(f'{od}/credits.txt', 'a') as f:
            f.write(f"{uid}\t{title}\t{c['license']}\t{re.sub('<[^>]+>', '', c['artist'])}\n")
        print(uid, flush=True)
        time.sleep(5)


if __name__ == '__main__' and sys.argv[1] == 'fetch2':
    fetch_from_cands(sys.argv[2], sys.argv[3], sys.argv[4])
