"""Verify destinations and text extraction, including the Chinese signage."""
from pypdf import PdfReader
from pathlib import Path
import json,sys
root=Path(__file__).resolve().parents[2]
r=PdfReader(root/'output/pdf/Timedivers-Field-Guide.pdf')
assert len(r.pages)==114
def source(name):
    return json.loads((root/'plan/data'/name).read_text(encoding='utf8'))
dest=r.named_destinations
assert len(dest)>=53
for name,ref in dest.items():
    assert int(name.split('-')[-1])==1+r.get_destination_page_number(ref),name
links=set()
pages=[]
for i,page in enumerate(r.pages):
    for key in page.get('/Annots',[]):
        a=key.get_object()
        if '/Dest' in a:assert a['/Dest'] in dest
        if '/A' in a and '/URI' in a['/A']:links.add(str(a['/A']['/URI']))
    text=''.join(page.extract_text().split())
    assert len(text)>32 and '\ufffd' not in text,i+1
    pages.append(text)
for i,site in enumerate(source('locations.json')):
    for pg in [52+2*i,53+2*i]:
        assert site['cn'] in pages[pg],(pg+1,site['cn'],pages[pg][:90])
        assert ''.join(site['name'].split()) in pages[pg],(pg+1,site['id'])
for i,case in enumerate(source('cases.json')):
    assert case['cn'] in pages[16+6*i],case['cn']
    for j,frame in enumerate(case['frames']):
        p=pages[18+i*6+j]
        assert frame['id'] in p and frame['answer'] in p
for title,notes,url in source('production.json')['sources']:assert url in links,title
print(len(pages),'pages,',len(dest),'page anchors and',len(links),'hyperlink destinations. Signage and all clock answers survived extraction.')
