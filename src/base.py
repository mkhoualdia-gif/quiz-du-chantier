QS=[]
def _a(ans): return [a if isinstance(a,(list,tuple)) else [a,a] for a in ans]
def B(t,c,qf,qe,ans,ff,fe,d=None):
    QS.append(dict(t=t,c=c,l="b",q=[qf,qe],a=_a(ans),f=[ff,fe],d=d))
def F(t,c,q,ans,f,d=None):
    QS.append(dict(t=t,c=c,l="fr",q=[q,q],a=[[a,a] for a in ans],f=[f,f],d=d))
def E(t,c,q,ans,f,d=None):
    QS.append(dict(t=t,c=c,l="en",q=[q,q],a=[[a,a] for a in ans],f=[f,f],d=d))
