QS=[]
def B(t,c,qf,qe,ans,ff,fe):
    QS.append(dict(t=t,c=c,l="b",q=[qf,qe],a=[a if isinstance(a,(list,tuple)) else [a,a] for a in ans],f=[ff,fe]))
def F(t,c,q,ans,f):
    QS.append(dict(t=t,c=c,l="fr",q=[q,q],a=[[a,a] for a in ans],f=[f,f]))
def E(t,c,q,ans,f):
    QS.append(dict(t=t,c=c,l="en",q=[q,q],a=[[a,a] for a in ans],f=[f,f]))
