"""Build script.json from the ElevenLabs voiceover transcript (word timestamps) so the subtitles, clip
boundaries and graphic cues follow the real voice. Subtitle text = what is actually spoken (English terms in
Latin script, highlighted). OFF = the voiceover starts OFF seconds into the video.

Usage: python3 vo_timing.py <vo.json>
"""
import json
import sys

OFF = 0.4
W = [w for s in json.load(open(sys.argv[1])) for w in s["words"]]
# subtitle chunks: (first word index, last word index, display text)
CH = [
    (0, 4, "آپ کی {k}English{/k} اچھی ہے…"),
    (5, 15, "لیکن کیا آپ کا {k}IELTS score{/k} بھی اتنا ہی اچھا ہوگا؟"),
    (16, 26, "بہت سے {k}students{/k} سمجھتے ہیں کہ {k}IELTS{/k} اور {k}PTE{/k}"),
    (27, 32, "بس ایک {k}basic English test{/k} ہیں۔"),
    (33, 44, "اگر {k}English{/k} آتی ہے تو اچھا {k}score{/k} خود ہی آ جائے گا…"),
    (45, 51, "لیکن حقیقت اس سے کچھ مختلف ہے۔"),
    (52, 58, "{k}IELTS{/k} میں چار اہم {k}skills{/k} ہوتی ہیں:"),
    (59, 63, "{k}Listening, Reading, Writing{/k} اور {k}Speaking{/k}۔"),
    (64, 73, "اور ان چاروں میں صرف {k}English{/k} جاننا کافی نہیں ہوتا،"),
    (74, 79, "بلکہ ہر {k}task{/k} کا {k}format{/k} سمجھنا"),
    (80, 89, "اور وقت کا صحیح استعمال کرنا بھی بہت ضروری ہے۔"),
    (90, 98, "صحیح {k}preparation{/k}، مسلسل {k}practice{/k} اور بہتر {k}strategy{/k} کے ساتھ"),
    (99, 112, "ہمارے {k}students{/k} {k}IELTS{/k} میں {k}7.5{/k} اور {k}8.0 Bands{/k} تک حاصل کر چکے ہیں۔"),
    (113, 124, "دوسری طرف {k}PTE{/k} بھی صرف {k}English{/k} کا ٹیسٹ نہیں ہے۔"),
    (125, 130, "یہ ایک {k}computer-based{/k} امتحان ہے،"),
    (131, 142, "جہاں آپ کی {k}speed, accuracy{/k} اور ہر {k}task{/k} کو سمجھنے کی صلاحیت"),
    (143, 151, "آپ کے {k}score{/k} میں اہم کردار ادا کرتی ہے۔"),
    (152, 156, "تو اب اپنی سوچ بدلیں۔"),
    (157, 161, "صرف {k}English{/k} سیکھنا کافی نہیں،"),
    (162, 168, "بلکہ صحیح {k}strategy{/k} کے ساتھ تیاری کرنا"),
    (169, 175, "اور مسلسل {k}practice{/k} کرنا بھی ضروری ہے۔"),
    (176, 184, "کیونکہ ایک اچھا {k}score{/k} صرف ایک نمبر نہیں ہوتا،"),
    (185, 196, "بلکہ یہ آپ کے {k}international future{/k} کی طرف پہلا قدم ہوتا ہے۔"),
    (197, 206, "{k}OrbisNexa Consultancy{/k} — آپ کا سفر صحیح {k}guidance{/k} کے ساتھ"),
]


def start(i):
    # whisper folds a preceding pause into the next word's start; trim long leading gaps
    w = W[i]
    return max(w["s"], w["e"] - 0.9) + OFF


subs = []
for a, b, txt in CH:
    t0, t1 = start(a), W[b]["e"] + OFF + 0.25
    subs.append([round(t0, 2), round(t1, 2), txt])
for k in range(len(subs) - 1):                 # no overlaps
    subs[k][1] = min(subs[k][1], subs[k + 1][0] - 0.05)
subs[-1][1] = round(subs[-1][1] + 2.5, 2)       # brand line stays a little longer

T = lambda i: round(start(i), 2)
clips = [
    dict(n=1, name="Opening hook", t0=0.0, t1=T(16)),
    dict(n=2, name="Breaking the myth", t0=T(16), t1=T(52)),
    dict(n=3, name="Understanding the reality", t0=T(52), t1=T(90)),
    dict(n=4, name="Real student achievements", t0=T(90), t1=T(113)),
    dict(n=5, name="The PTE perspective", t0=T(113), t1=T(152)),
    dict(n=6, name="Change your mindset", t0=T(152), t1=T(176)),
    dict(n=7, name="International future & brand reveal", t0=T(176), t1=84.0),
]
cues = dict(listening=T(59), reading=T(60), writing=T(61), speaking=T(63),
            band75=T(103), band80=T(106), speed=T(134), accuracy=T(135), task=T(137),
            english=T(158), strategy=T(164), practice=T(171), future=T(189), brand=T(197), duration=84.0)
json.dump(dict(offset=OFF, clips=clips, cues=cues, subs=subs), open("script.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(clips, indent=0)); print(cues)
