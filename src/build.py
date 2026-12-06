import json,collections,sys
sys.path.insert(0,'.')
from base import QS
import q1,q2,q3,q4,q5,q6
for i,q in enumerate(QS):
    q['id']=i
    assert len(q['a'])==4,(q['q'])
    for a in q['a']: assert len(a)==2
print(len(QS))
print(collections.Counter(q['t'] for q in QS))
print(collections.Counter(c for q in QS for c in q['c']).most_common())
print(collections.Counter(q['l'] for q in QS))
json.dump(QS,open('/tmp/quiz/out/questions.json','w'),ensure_ascii=False,separators=(',',':'))
