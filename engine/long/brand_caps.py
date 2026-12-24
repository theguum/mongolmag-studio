"""Show brand names in Latin letters in the captions (timing.json) while the voice reads them in Cyrillic. Run after fix_caps.py."""
import json,re,sys
M={'эппл':'Apple','айфон':'iPhone','айпод':'iPod','аймак':'iMac','майкрософт':'Microsoft'}
p=sys.argv[1]+'/timing.json';t=json.load(open(p));n=0
for w in t['words']:
    m=re.match(r'^(\W*)('+'|'.join(M)+r')(\w*)(.*)$',w['w'],re.I|re.S)
    if m:w['w']=m[1]+M[m[2].lower()]+('-'+m[3] if m[3] else '')+m[4];n+=1
json.dump(t,open(p,'w'),ensure_ascii=False,indent=1);print('names',n)
