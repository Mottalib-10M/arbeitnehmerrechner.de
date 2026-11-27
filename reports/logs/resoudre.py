import re,sys
# choix par conflit : 'o' = site, 't' = trame, ou une chaîne de remplacement
f=sys.argv[1]; choix=sys.argv[2:]
s=open(f).read()
pat=re.compile(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',re.S)
it=iter(choix)
def r(m):
    c=next(it)
    return m.group(1) if c=='o' else m.group(2) if c=='t' else open(c).read()
s=pat.sub(r,s); open(f,'w').write(s)
