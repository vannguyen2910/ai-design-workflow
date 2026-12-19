# Two standalone diagrams built on diagram-design's template.html (flowchart, swimlane); deck purple as accent.
import re
T=open('/Users/winnie.nguyen/.claude/plugins/cache/diagram-design/diagram-design/2.6.192/skills/diagram-design/assets/template.html').read()
INK,MUTED,ACC,TINT,PAPER='#2d3142','#4f5d75','#6b3fee','rgba(107,63,238,0.08)','#f5f5f5'
SANS,MONO="'Geist', system-ui, sans-serif","'Geist Mono', ui-monospace, monospace"
def doc(slug,eyebrow,title,desc,w,h,body):
    s=T.replace('<title>Diagram</title>',f'<title>{title}</title>').replace('[Type] · Diagram Design',eyebrow).replace('[Diagram title]',title).replace('[diagram-slug]',slug)
    s=s.replace('[One sentence describing what the diagram shows]',desc).replace('#bf4520',ACC).replace('viewBox="0 0 960 600"',f'viewBox="0 0 {w} {h}"').replace('min-width: 960px',f'min-width: {w}px').replace('max-width: 1200px',f'max-width: {w}px')
    s=re.sub(r'\n\s*<!--.*?-->','',s,flags=re.S)
    return s.replace('</svg>',body+'\n      </svg>')
def T_(x,y,lines,size=14,w=600,fill=INK,fam=SANS,extra=''):
    y0=y-(len(lines)-1)*9
    return ''.join(f'<text x="{x}" y="{y0+i*18+5}" text-anchor="middle" font-family="{fam}" font-size="{size}" font-weight="{w}" fill="{fill}"{extra}>{l}</text>' for i,l in enumerate(lines))
def mask(x,y,inner,w,h,rx): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{PAPER}"/>'+inner
def step(cx,cy,l,w=176,h=56): return mask(cx-w//2,cy-h//2,f'<rect x="{cx-w//2}" y="{cy-h//2}" width="{w}" height="{h}" rx="6" fill="#ffffff" stroke="{INK}"/>',w,h,6)+T_(cx,cy,l)
def oval(cx,cy,l,w=176,h=56,f=False): return f'<rect x="{cx-w//2}" y="{cy-h//2}" width="{w}" height="{h}" rx="20" fill="{TINT if f else "#ffffff"}" stroke="{ACC if f else INK}"/>'+T_(cx,cy,l)
def ask(cx,cy,l): return f'<polygon points="{cx},{cy-44} {cx+88},{cy} {cx},{cy+44} {cx-88},{cy}" fill="#ffffff" stroke="{INK}"/>'+T_(cx,cy,l,12)
def path(d): return f'<path d="{d}" fill="none" stroke="{MUTED}" marker-end="url(#arrow)"/>'
def lab(x,y,t): return f'<rect x="{x-16}" y="{y-8}" width="32" height="16" rx="2" fill="{PAPER}"/>'+T_(x,y-1,[t],10,500,MUTED,MONO,' letter-spacing="0.06em"')

# user flow: 5 columns, 4 rows
X=[120+248*i for i in range(5)]; Y=[64,208,368,512]
a=[path(f'M{X[i]+88} {Y[0]}H{X[i+1]-88}') for i in range(4)]
a+=[path(f'M{X[4]} {Y[0]+28}V{Y[1]-44}'),
 path(f'M{X[4]-88} {Y[1]}H{X[3]+88}'), lab(X[4]-124,Y[1]-16,'YES'),
 path(f'M{X[3]} {Y[1]-28}V{Y[0]+28}'),
 path(f'M{X[4]} {Y[1]+44}V{Y[2]-28}'), lab(X[4]+28,Y[1]+64,'NO')]
a+=[path(f'M{X[i]-88} {Y[2]}H{X[i-1]+88}') for i in (4,3,2,1)]
a+=[path(f'M{X[0]} {Y[2]-44}V288H{X[4]-48}V{Y[2]-28}'), lab(X[0]+28,Y[2]-64,'NO'),
 path(f'M{X[0]} {Y[2]+44}V{Y[3]-44}'), lab(X[0]+28,Y[2]+64,'YES'),
 path(f'M{X[0]+88} {Y[3]}H{X[1]-88}'), lab(X[0]+124,Y[3]-16,'NO'),
 path(f'M{X[0]} {Y[3]+44}V584H{X[4]}V{Y[2]+28}'), lab(X[0]+28,Y[3]+60,'YES')]
n=[oval(X[0],Y[0],['Visits farmer','dashboard']),step(X[1],Y[0],['Opens weekly','listing']),step(X[2],Y[0],['Sees last week’s','list as template']),step(X[3],Y[0],['Adds products']),step(X[4],Y[0],['Adjusts quantities','and availability']),
 ask(X[4],Y[1],['Product out','of season?']),step(X[3],Y[1],['Marks unavailable','or removes it']),
 step(X[4],Y[2],['Adds product info','and metadata']),step(X[3],Y[2],['Adds harvest date','to each product']),step(X[2],Y[2],['Adds “how it’s','grown” context']),step(X[1],Y[2],['Reviews full','listing']),ask(X[0],Y[2],['Publishes','listing?']),
 ask(X[0],Y[3],['Missing','information?']),oval(X[1],Y[3],['Products live','for consumers'],f=True)]
open('user-flow.html','w').write(doc('user-flow','Flowchart · Urban Farming · AI-assisted draft','List my weekly harvest','A farmer updates the weekly listing, handles out of season products and publishes once nothing is missing.',1232,600,''.join(a+n)))

# process map: swimlane
S=['Get ready to sell','Discover','Customise','Purchase','Receive','After purchase']
C=[208+184*i for i in range(6)]
g=''.join(T_(x,16,[s.upper()],10,500,MUTED,MONO,' letter-spacing="0.12em"') for x,s in zip(C,S))
g+=''.join(f'<path d="M0 {y}H1216" stroke="rgba(45,49,66,0.12)"/>' for y in (40,200,400))
g+=T_(56,120,['FARMER'],10,500,INK,MONO,' letter-spacing="0.18em"')+T_(56,300,['CONSUMER'],10,500,INK,MONO,' letter-spacing="0.18em"')
a=[path(f'M{C[0]} 108V132'),f'<path d="M{C[0]} 188V264H{C[1]-80}" fill="none" stroke="{ACC}" marker-end="url(#arrow-accent)"/>']
a+=[path(f'M{C[i]+80} 264H{C[i+1]-80}') for i in range(1,5)]
a+=[path(f'M{C[3]} 292V316'),path(f'M{C[5]} 292V316')]
n=[oval(C[0],80,['Register and build','the farm profile'],160),step(C[0],160,['Publish profile','on the map'],160),
 step(C[1],264,['Find stalls, bags','and farm info'],160),step(C[2],264,['Customise bag','(optional)'],160),step(C[3],264,['Choose collect','or deliver'],160),step(C[3],344,['Buy once or','subscribe, pay'],160),
 step(C[4],264,['Collect or receive','the bag'],160),step(C[5],264,['Review and rate'],160),oval(C[5],344,['Manage','subscription'],160,f=True)]
open('process-map.html','w').write(doc('process-map','Swimlane · Urban Farming · AI-assisted draft','From farm profile to repeat order','The farmer publishes a profile, then the consumer discovers, customises, buys, receives, reviews and manages a subscription.',1216,408,g+''.join(a+n)))
