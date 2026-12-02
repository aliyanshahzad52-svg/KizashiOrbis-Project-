"""Build caption timings: the exact script text (URDU_VO_NARRATION.txt), aligned word-by-word to the
recording via the faster-whisper word timestamps (tr.json).  Writes captions.js -> window.CAPS.
Usage: python3 captions.py URDU_VO_NARRATION.txt tr.json captions.js
"""
import difflib, json, re, sys

script = open(sys.argv[1], encoding='utf-8').read()
tr = json.load(open(sys.argv[2], encoding='utf-8'))
hw = [(w['w'].strip(), w['s'], w['e']) for s in tr for w in s['words'] if w['w'].strip()]

def norm(w):
    w = re.sub(r'[ً-ٰٟٔ]', '', w)              # diacritics
    w = re.sub(r'[^\w]', '', w)
    for a, b in (('ي', 'ی'), ('ى', 'ی'), ('ك', 'ک'), ('ه', 'ہ'), ('ۃ', 'ہ'), ('ئ', 'ی'), ('ؤ', 'و')):
        w = w.replace(a, b)
    return w.lower()

POST = {'ہے', 'ہیں', 'کی', 'کے', 'کا', 'میں', 'کو', 'سے', 'نے', 'پر', 'تک', 'گئی', 'تھی', 'تھی۔', 'ہے۔', 'ہیں۔', 'کرنے', 'Consultancy'}
# caption chunks: split lines on the spoken pauses (…, ۔ ، ؟ !) and keep them short
chunks = []
for line in script.splitlines():
    line = line.strip()
    if not line:
        continue
    parts = [p.strip() for p in re.split(r'(?<=[…۔؟!،])\s+', line) if p.strip()]
    for p in parts:
        words = p.split()
        while len(' '.join(words)) > 38 and len(words) > 3:   # long phrase -> split near the middle,
            L = len(' '.join(words)); best = None                # never starting a line with a postposition
            for k in range(2, len(words) - 1):
                if words[k] in POST:
                    continue
                d = abs(len(' '.join(words[:k])) - (L / 2 if L < 80 else 36))
                if best is None or d < best[0]:
                    best = (d, k)
            k = best[1] if best else len(words) // 2
            chunks.append(words[:k]); words = words[k:]
        if chunks and len(words) <= 2 and len(chunks[-1]) <= 3 and not chunks[-1][-1].endswith(('۔', '؟', '!')):
            chunks[-1] += words                         # glue very short fragments
        else:
            chunks.append(words)

sw = [w for c in chunks for w in c]
A = [norm(w) for w in sw]; B = [norm(w[0]) for w in hw]
times = [None] * len(sw)
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal' or (tag == 'replace' and i2 - i1 == j2 - j1):
        for k in range(i2 - i1):
            times[i1 + k] = (hw[j1 + k][1], hw[j1 + k][2])
    elif tag == 'replace':                                # e.g. 'OrbisNexa' vs 'اوربس نیکسا': spread the span
        t0, t1 = hw[j1][1], hw[j2 - 1][2]
        n = i2 - i1
        for k in range(n):
            times[i1 + k] = (t0 + (t1 - t0) * k / n, t0 + (t1 - t0) * (k + 1) / n)
# interpolate anything still unmatched
known = [i for i, t in enumerate(times) if t]
for i, t in enumerate(times):
    if t is None:
        a = max([k for k in known if k < i], default=None); b = min([k for k in known if k > i], default=None)
        ta = times[a][1] if a is not None else 0.0; tb = times[b][0] if b is not None else ta + 0.4
        times[i] = (ta, tb)
matched = sum(1 for tag, i1, i2, *_ in sm.get_opcodes() if tag == 'equal' for _ in range(i2 - i1))
print(f'{len(chunks)} captions, {len(sw)} words, {matched} matched exactly')

caps, i = [], 0
for c in chunks:
    ws = [[w, round(times[i + k][0], 3)] for k, w in enumerate(c)]
    caps.append({'t0': round(times[i][0] - 0.08, 3), 't1': round(times[i + len(c) - 1][1], 3), 'w': ws}); i += len(c)
# each caption holds until the next one starts, unless there is a long pause
for a, b in zip(caps, caps[1:]):
    a['t1'] = round(b['t0'] - 0.02, 3) if b['t0'] - a['t1'] < 0.9 else round(a['t1'] + 0.35, 3)
caps[-1]['t1'] = round(caps[-1]['t1'] + 0.6, 3)
open(sys.argv[3], 'w', encoding='utf-8').write('window.CAPS = ' + json.dumps(caps, ensure_ascii=False) + ';\n')
for c in caps: print(f"{c['t0']:7.2f}-{c['t1']:7.2f}  {' '.join(w for w, _ in c['w'])}")
