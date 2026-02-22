import re
path='c:/Users/Joel Joyson N/OneDrive/Documents/MIT-B/src/App.jsx'
with open(path,'r',encoding='utf-8') as f:
    text=f.read()
print('opens',len(re.findall(r'<div[^>/]*?>',text)),'closes',len(re.findall(r'</div>',text)))
