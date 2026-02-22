import re
path='c:/Users/Joel Joyson N/OneDrive/Documents/MIT-B/src/App.jsx'
src=open(path,encoding='utf-8').read()
# find all tags
pattern=re.compile(r'<\s*(/)?\s*([A-Za-z0-9_.$:-]+)([^>]*)>', re.M)
stack=[]
unmatched_closes=[]
for m in pattern.finditer(src):
    is_close = bool(m.group(1))
    tag = m.group(2)
    rest = m.group(3) or ''
    span=start=m.start()
    # determine if self-closing
    self_close = rest.strip().endswith('/')
    # ignore jsx expressions like { ... } (not tags)
    if is_close:
        if stack and stack[-1][0]==tag:
            stack.pop()
        else:
            unmatched_closes.append((tag, src.count('\n',0,span)+1, m.group(0)))
    else:
        # treat fragments and lowercase html tags too
        if self_close:
            continue
        # Void HTML elements that don't need closing
        voids=set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'])
        if tag.lower() in voids:
            continue
        stack.append((tag, src.count('\n',0,span)+1, m.group(0)))

print('Unmatched closing tags:', len(unmatched_closes))
for u in unmatched_closes:
    print('CLOSE',u)
print('\nRemaining open tags:', len(stack))
for s in stack[-30:]:
    print('OPEN', s)
