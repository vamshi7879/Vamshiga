path='c:/Users/Joel Joyson N/OneDrive/Documents/MIT-B/src/App.jsx'
with open(path,'r',encoding='utf-8') as f:
    for i,l in enumerate(f, start=1):
        if '`' in l:
            print(i, l.rstrip())
