import json,collections,sys,os
here=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,here)
from base import QS
import q1,q2,q3,q4,q5,q6,q7
DM=json.load(open(os.path.join(here,'difficulty.json')))
for i,q in enumerate(QS):
    q['id']=i
    if q['d'] is None: q['d']=DM.get(q['q'][0],2)
    assert len(q['a'])==4,(q['q'])
    for a in q['a']: assert len(a)==2
print(len(QS))
print(collections.Counter(q['t'] for q in QS))
print(collections.Counter(q['d'] for q in QS))
print(collections.Counter(c for q in QS for c in q['c']).most_common(14))
json.dump(QS,open(os.path.join(here,'..','questions.json'),'w'),ensure_ascii=False,separators=(',',':'))
