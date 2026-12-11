"""Find section markers in body.pdf -> toc.json; or merge cover+body+back.
usage: python3 assemble.py toc <builddir>   |   python3 assemble.py merge <builddir> <out.pdf>"""
import sys, json, re
from pypdf import PdfReader, PdfWriter
cmd, d = sys.argv[1], sys.argv[2]
if cmd == 'toc':
    toc = {}
    for i, pg in enumerate(PdfReader(f'{d}/body.pdf').pages, 1):
        for m in re.findall(r'@@(S\d\d)@@', (pg.extract_text() or '').replace('\n', '')):
            toc.setdefault(m, str(i))
    json.dump(toc, open(f'{d}/toc.json', 'w'), indent=0)
    print(toc, 'pages:', len(PdfReader(f'{d}/body.pdf').pages))
else:
    w = PdfWriter()
    for f in ('cover', 'body', 'back'):
        for pg in PdfReader(f'{d}/{f}.pdf').pages:
            w.add_page(pg)
    w.add_metadata({'/Title': 'Student Document Attestation, Apostille & Translation Guide',
                    '/Author': 'OrbisNexa Consultancy', '/Subject': 'IBCC, HEC, MOFA Apostille and Italian translation guide'})
    w.write(sys.argv[3]); print('wrote', sys.argv[3], len(w.pages), 'pages')
