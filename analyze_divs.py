import re
path=r'c:/Users/Joel Joyson N/OneDrive/Documents/MIT-B/src/App.jsx'
with open(path,'r',encoding='utf-8') as f:
    lines=f.readlines()

stack=[]
unmatched_closes=[]
for i,l in enumerate(lines, start=1):
    # find all tags in the line in order
    for m in re.finditer(r'<\s*/?\s*div[\s>]', l):
        tag = l[m.start():].split('>')[0] + '>'
        if tag.startswith('</'):
            if stack:
                stack.pop()
            else:
                unmatched_closes.append((i, l.strip()))
        else:
            # ignore self-closing <div ... />
            if '/>' in l[m.start():].split('>')[0]:
                continue
            stack.append((i, l.strip()))

print('Unmatched closing tags:', len(unmatched_closes))
for u in unmatched_closes:
    print('CLOSE at', u[0], ':', u[1])

print('\nRemaining unclosed opening tags:', len(stack))
for s in stack:
    print('OPEN at', s[0], ':', s[1])
