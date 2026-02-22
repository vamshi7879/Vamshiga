import re, sys
path='c:/Users/Joel Joyson N/OneDrive/Documents/MIT-B/src/App.jsx'
with open(path,'r',encoding='utf-8') as f:
    lines=f.readlines()
opens=[]
closes=[]
for i,l in enumerate(lines, start=1):
    if '<div' in l and not '</div>' in l:
        opens.append((i,l.strip()))
    if '</div>' in l:
        closes.append((i,l.strip()))
print('opens:', len(opens))
for o in opens: print(o)
print('closes:', len(closes))
for c in closes: print(c)
