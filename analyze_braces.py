path='c:/Users/Joel Joyson N/OneDrive/Documents/MIT-B/src/App.jsx'
with open(path,'r',encoding='utf-8') as f:
    text=f.read()
start = text.find('return (')
if start==-1:
    print('return not found')
    raise SystemExit
# scan from start to find matching closing ')' for return
paren=0
brace=0
angle=0
in_string=None
i=start
mismatch=None
while i < len(text):
    c=text[i]
    # handle string starts/ends
    if in_string:
        if c==in_string:
            # check for escaped quote
            if text[i-1]!='\\':
                in_string=None
    else:
        if c in ('"',"'","`"):
            in_string=c
        elif c=='(':
            paren+=1
        elif c==')':
            paren-=1
            if paren==0:
                # end of return expression
                end=i
                break
        elif c=='{':
            brace+=1
        elif c=='}':
            brace-=1
            if brace<0:
                mismatch=i
                break
    i+=1
if mismatch:
    # show context around mismatch
    ln = text.count('\n',0,mismatch)+1
    startline = max(1, ln-4)
    lines = text.splitlines()
    print('Mismatch } at char',mismatch,'line',ln)
    for idx in range(startline, min(ln+4, len(lines))+1):
        print(f'{idx}: {lines[idx-1]}')
else:
    print('No premature } mismatch. paren:',paren,'brace:',brace)
    endline = text.count('\n',0,end)+1
    print('return block ends at line', endline)
    # print few lines before end
    lines=text.splitlines()
    for idx in range(max(1,endline-6), endline+2):
        print(f'{idx}: {lines[idx-1]}')
